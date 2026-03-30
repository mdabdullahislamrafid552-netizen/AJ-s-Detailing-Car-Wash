import { motion } from 'motion/react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0 bg-[url('https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/387157838_18199114084273854_8053873492404410490_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=MzIwNzk3NDYzNzY2OTg2MTg1MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQzOS5zZHIuQzMifQ%3D%3D&_nc_ohc=Mu_fmnfpLEQQ7kNvwH6dKwj&_nc_oc=AdoG07cKiOT4pHeOkMbaTi_026GZ_KGefdniQlUTGdRELBO03Lkhbyr8w6vabMzmmk4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=ZnXPbFQVRo8BecKXRBiQ-g&_nc_ss=7a32e&oh=00_AfwvqJw8IPDWTrEhBomBUwKCD9ps9dbG5dtcAQxvIyTdpQ&oe=69D0112A')] bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-left flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <MapPin size={16} className="text-accent" />
          <span className="text-sm font-medium tracking-wide text-gray-200 uppercase">
            Serving all Phoenix Metropolitan Area
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6"
        >
          PROFESSIONAL <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400 text-glow">
            MOBILE DETAILING
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl text-gray-400 max-w-2xl mb-10 font-light"
        >
          We bring water, power, and results. No hookups needed. We show up with everything and leave your car looking better than new.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="tel:602-903-9866"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-bold text-lg transition-all active:scale-95 hover-target box-glow"
          >
            <Phone size={20} />
            602-903-9866
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg transition-all active:scale-95 hover-target backdrop-blur-md"
          >
            <MessageCircle size={20} />
            Book Now
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-gray-500">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </section>
  );
}
