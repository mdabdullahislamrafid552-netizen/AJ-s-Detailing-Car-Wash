import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ParallaxBreak() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <section ref={ref} className="relative h-[60vh] overflow-hidden flex items-center justify-center">
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[140%] -top-[20%] bg-[url('https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/457038558_18239609194273854_5924066249416270649_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzQ0MzYzNTQ1NzE4MTk1NDY4MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=d8ztqipws7oQ7kNvwHgApx2&_nc_oc=AdrR0nxvMHAtdWGk0ZqI_XYbLMR0jG82nCHYHzBtAVDEHvtb1xrhPUQIrUK5N2UyAM4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Zq3MxZ500idT9ZVg3alrOA&_nc_ss=7a32e&oh=00_AfytTj9Gih8dXYT-Y2Y7qiihGvH20KNmgtpByZ1qad0xAw&oe=69D00D9D')] bg-cover bg-center"
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
        >
          Stop driving a <span className="text-accent text-glow">dirty car.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 font-light mb-10"
        >
          Get a proper detail — done at your location.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          href="#contact"
          className="inline-block bg-accent hover:bg-accent-hover text-white px-10 py-5 rounded-full font-bold text-xl transition-all active:scale-95 hover-target box-glow"
        >
          Book Your Detail Now
        </motion.a>
      </div>
    </section>
  );
}
