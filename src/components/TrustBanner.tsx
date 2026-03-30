import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const trustItems = [
  '100% Hand Washed',
  'De-Ionized Water Used',
  'Mobile & Self-Sufficient',
  'Consistent, High-Quality Finish',
  'Professional-Grade Tools',
  'Fully Equipped Vans',
];

export default function TrustBanner() {
  return (
    <div className="w-full bg-accent/10 border-y border-accent/20 py-4 overflow-hidden relative flex items-center">
      <div className="absolute left-0 w-20 h-full bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 w-20 h-full bg-gradient-to-l from-black to-transparent z-10" />
      
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        className="flex whitespace-nowrap items-center gap-8 px-4"
      >
        {/* Render twice for seamless loop */}
        {[...trustItems, ...trustItems].map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <Star className="text-accent fill-accent" size={16} />
            <span className="text-sm md:text-base font-bold uppercase tracking-widest text-gray-300">
              {item}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
