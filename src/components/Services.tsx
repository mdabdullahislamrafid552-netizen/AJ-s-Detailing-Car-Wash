import { motion } from 'motion/react';
import { Droplets, Sparkles, Shield, Car } from 'lucide-react';

const services = [
  {
    title: 'Exterior Wash',
    description: 'Foam bath, wheel & tire cleaning, ceramic wax, and trim dressing.',
    icon: <Droplets size={32} className="text-accent" />,
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-2',
  },
  {
    title: 'Interior Detail',
    description: 'Thorough vacuum, fabric shampoo, steam cleaning, and conditioning.',
    icon: <Sparkles size={32} className="text-accent" />,
    image: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?q=80&w=800&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
  },
  {
    title: 'Paint Correction',
    description: 'One-step polishing to remove 50-70% of defects and restore shine.',
    icon: <Car size={32} className="text-accent" />,
    image: 'https://images.unsplash.com/photo-1587525458058-29007f354972?q=80&w=800&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
  },
  {
    title: 'Ceramic Coating',
    description: 'Long-lasting protection with 6-12 month sealants for ultimate gloss.',
    icon: <Shield size={32} className="text-accent" />,
    image: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-2',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
        >
          Our <span className="text-accent">Services</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          We offer a comprehensive range of detailing services designed to restore, protect, and maintain your vehicle's appearance.
        </motion.p>
      </div>

      {/* Desktop Bento Grid / Mobile Carousel */}
      <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative group overflow-hidden rounded-3xl min-w-[85vw] md:min-w-0 snap-center ${service.colSpan} h-[400px] hover-target`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end p-8">
              <div className="mb-4 bg-black/50 backdrop-blur-md w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-accent/50 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">{service.title}</h3>
              <p className="text-gray-300 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
