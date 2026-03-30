import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Mail, Instagram, Facebook, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      (e.target as HTMLFormElement).reset();
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
            Ready for a <br />
            <span className="text-accent">Proper Detail?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-md">
            We bring the detail shop to your driveway. Fully equipped with water and power.
          </p>

          <div className="space-y-8 mb-12">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                <Phone className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Call or Text</h4>
                <a href="tel:602-903-9866" className="text-2xl font-bold text-white hover:text-accent transition-colors hover-target">
                  602-903-9866
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                <MapPin className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Service Area</h4>
                <p className="text-xl font-medium text-white">
                  Serving all Phoenix Metropolitan Area
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                <Mail className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Email</h4>
                <a href="mailto:booking@ajsdetailing.com" className="text-xl font-medium text-white hover:text-accent transition-colors hover-target">
                  booking@ajsdetailing.com
                </a>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-accent hover:border-accent transition-all hover-target">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-accent hover:border-accent transition-all hover-target">
              <Facebook size={20} />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden min-h-[500px] flex flex-col justify-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center text-center h-full relative z-10"
              >
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} className="text-accent" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Request Sent!</h3>
                <p className="text-gray-400">
                  Thank you for reaching out. We'll get back to you shortly to confirm your detail appointment.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10"
              >
                <h3 className="text-2xl font-bold mb-8">Request a Quote</h3>
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="relative group">
                      <input type="text" id="firstName" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent peer transition-colors" placeholder=" " required />
                      <label htmlFor="firstName" className="absolute left-0 top-3 text-gray-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-300">First Name</label>
                    </div>
                    <div className="relative group">
                      <input type="text" id="lastName" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent peer transition-colors" placeholder=" " required />
                      <label htmlFor="lastName" className="absolute left-0 top-3 text-gray-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-300">Last Name</label>
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <input type="tel" id="phone" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent peer transition-colors" placeholder=" " required />
                    <label htmlFor="phone" className="absolute left-0 top-3 text-gray-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-300">Phone Number</label>
                  </div>

                  <div className="relative group">
                    <input type="text" id="vehicle" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent peer transition-colors" placeholder=" " required />
                    <label htmlFor="vehicle" className="absolute left-0 top-3 text-gray-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-300">Vehicle Make & Model</label>
                  </div>
                  
                  <div className="relative group">
                    <select id="service" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent peer transition-colors appearance-none" required defaultValue="">
                      <option value="" disabled hidden></option>
                      <option value="detailed" className="bg-black text-white">Detailed Wash Package ($100+)</option>
                      <option value="interior" className="bg-black text-white">Interior Detail Package ($225+)</option>
                      <option value="polishing" className="bg-black text-white">Polishing Package ($250+)</option>
                      <option value="gold" className="bg-black text-white">Gold Package ($300+)</option>
                      <option value="other" className="bg-black text-white">Other / Custom</option>
                    </select>
                    <label htmlFor="service" className="absolute left-0 top-3 text-gray-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-valid:-top-4 peer-valid:text-xs peer-valid:text-gray-300 pointer-events-none">Select Service</label>
                  </div>

                  <div className="relative group pt-4">
                    <textarea id="message" rows={3} className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent peer transition-colors resize-none" placeholder=" "></textarea>
                    <label htmlFor="message" className="absolute left-0 top-7 text-gray-500 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-300">Additional Details (Optional)</label>
                  </div>

                  <button type="submit" className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-xl font-bold text-lg transition-all active:scale-95 hover-target box-glow mt-4">
                    Send Request
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
