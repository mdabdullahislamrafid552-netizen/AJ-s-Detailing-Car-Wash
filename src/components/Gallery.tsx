import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/656117544_18310136623273854_4443095570307965726_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=102&ig_cache_key=Mzg1OTU4MDgwOTkyNTE3MzczOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkwOS5oZHIuQzMifQ%3D%3D&_nc_ohc=dqU89lbnWn4Q7kNvwFPndUS&_nc_oc=Adrqk9PdO1eijWwLkmKoFP_5BEeBp1NZvgS5NVlGI8m_84nugkFI2E8U04hUW-K1Ueg&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_Afx1ixlw7jFmxJUv6jzxKv_pYRwTRcUFOS6rwPxUFFOrQA&oe=69D02A69',
  'https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/637257307_18305685946273854_1556496267945587596_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=104&ig_cache_key=MzgzODMwMzQ4MjI5ODM0NjM1Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxMC5oZHIuQzMifQ%3D%3D&_nc_ohc=-VgSF2tyIZUQ7kNvwGfTXvN&_nc_oc=AdqVnTHTHcNMvRlrJbmr993WmM52lTYVHycYNS9vppl29uUZ1-HrNbyy-j9HEdYm3GU&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfxpnOQp4y08B8syhLY5XD-ymh7aVhCCncz3gUvCVZpXcg&oe=69D02517',
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/564196722_18288482674273854_8895571449130295539_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=103&ig_cache_key=Mzc0MjE0ODU4NjQ2NTk5NDI3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxMC5oZHIuQzMifQ%3D%3D&_nc_ohc=CaT2c_K1Q18Q7kNvwFGplpr&_nc_oc=AdqYKMH5aMPm4o22hlyeladJnC1xOgG78IZcFqoU81B0aqeT9JLb7BgylzfZxcz__EI&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfyPAHmQr70ce3o0qE5f7n2s2Z_UrE5kgKo8t1Pxiaw4WA&oe=69D030EC',
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/579684259_18293252314273854_8889938845244143188_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=101&ig_cache_key=Mzc2MzAxMDk3NDY2MTEzNTIwNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxMC5oZHIuQzMifQ%3D%3D&_nc_ohc=IyOGAhhSkqkQ7kNvwESCTgY&_nc_oc=AdoihPcwZuEGLeYK0sahRuyTPXzgfVBKRHu4SVWOI2Jy2kTAepbq9XO6WhBqXxO4CgI&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfwlUScTc81msEq_W_GlBGrOY6pPgzG3sjLSi4eTMM5-NA&oe=69D034F6',
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/530927770_18280430299273854_1770179694107072634_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=107&ig_cache_key=MzY5NjQxMTQ3OTEwNTk4MzYwNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTUzMC5oZHIuQzMifQ%3D%3D&_nc_ohc=b6iPpIPudpsQ7kNvwFb__Cw&_nc_oc=AdqF7598kPOBod5e-emGR_ZQjs5FFjGNYq1zBDfitzIUwXtZiVmmNblBZuwp_NeomPE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfxCvWO1VmLGWEW1K1kE-wwOTBn18vDI_9loFG7ig1yuTQ&oe=69D01A62',
  'https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/541609801_18282690730273854_3883069405006124585_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=110&ig_cache_key=MzcxMTQyNzcxMzU0NzQ3ODk1OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ1Mi5oZHIuQzMifQ%3D%3D&_nc_ohc=wPLBgGLjxXsQ7kNvwFj5a6q&_nc_oc=Ado459lJIxSwGxOQr33y1HCJxvEzAJaI-j9HJMm_LvU7JVPAtUX7Aok74g9bYu9PVjc&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfwwvhJlwyGcy409NKqyJfPkq5uJqJt5g-WNbCWgChEfTQ&oe=69D01502',
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/522118243_18278196391273854_2145112185239868014_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzY4MTcxNzM5ODMzNzM4NjQ5Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0NC5zZHIuQzMifQ%3D%3D&_nc_ohc=DCXHs_Y0-r4Q7kNvwGe3jMm&_nc_oc=AdrckQIDKiOxllakjzAmwseYeV9tmoHmPch96zfmFJ7nL7iJSCXjV_UQx7I6w3CdSOg&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfyJsYk4iRz8Mkij012sNUtAkDjpKcd57tXv3Y-A_yT24A&oe=69D03D12',
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/521377712_18278196829273854_3955854364649800121_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzY4MTcxOTE5MDExODczNTcwMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxNS5zZHIuQzMifQ%3D%3D&_nc_ohc=0Bgf9M5PE74Q7kNvwHvF234&_nc_oc=AdpJ6MMxpHQxdk5BKTXPBgC-22q7nlgI4oY5wV6f1QzTezsRRPvjUtQkl3KPwpMKIqk&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfxWIp-3vglMZCAwQf6m7seF4tNxdOG7wd6xaPjF8vUDTA&oe=69D01D47',
  'https://instagram.fdac2-2.fna.fbcdn.net/v/t51.75761-15/500755318_18271874596273854_1197459064447258512_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzY0MDY2MDIxODgzMDQwNzg4OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=cgKgKX2mnjAQ7kNvwF1lMMV&_nc_oc=AdpC-uvD66zQ0HtX-mhgDPQHbGnCazrtKpJh1qurWrmblbLlcJ551EAJqXrEELjBdY4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_Afz6MlpxAfB1MY7-TS9f7ykWyPU--IvJJ5DpIfypOXTTXg&oe=69D01357',
  'https://instagram.fdac2-1.fna.fbcdn.net/v/t51.75761-15/504067816_18275922862273854_1608095665482794774_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzY2NjUzMDk3Mzk1NjUxNjI1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=4shyGPxvT6sQ7kNvwFhE8vf&_nc_oc=Adr-KbNK6HJ0QXtVs9qd2v9NMAUqKNI83_T3mmUVgHgM3tPRI-kRh124wvzXwBy8X84&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=fqCMAZxuu_RdiJnmYl4kTg&_nc_ss=7a32e&oh=00_AfwJDzAgQuFVwo0L0PjLrbdQyK-q2G9ENnSo6V_caIySzw&oe=69D03BB9'
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 45 : -45,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = images.length - 1;
      if (nextIndex >= images.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
        >
          Our <span className="text-accent">Work</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          Swipe to see the difference a professional detail makes.
        </motion.p>
      </div>

      <div className="relative h-[400px] md:h-[600px] w-full max-w-3xl mx-auto flex items-center justify-center" style={{ perspective: 1000 }}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
              rotateY: { duration: 0.4 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="absolute w-full h-full object-cover rounded-3xl shadow-2xl cursor-grab active:cursor-grabbing"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          className="absolute left-4 md:-left-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-accent hover:border-accent transition-all z-10 hover-target"
          onClick={() => paginate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <button
          className="absolute right-4 md:-right-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-accent hover:border-accent transition-all z-10 hover-target"
          onClick={() => paginate(1)}
        >
          <ChevronRight size={24} />
        </button>
      </div>
      
      {/* Indicators */}
      <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-md mx-auto">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`h-2 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-accent' : 'w-2 bg-white/20 hover:bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
}
