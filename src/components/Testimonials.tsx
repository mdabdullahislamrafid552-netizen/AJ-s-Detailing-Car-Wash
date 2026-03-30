import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Michael T.',
    role: 'Tesla Model S Owner',
    text: 'AJ did an incredible job on my Tesla. The ceramic coating looks like glass. Best part? I didn\'t even have to leave my house.',
    rating: 5,
  },
  {
    name: 'Sarah L.',
    role: 'Range Rover Owner',
    text: 'With two kids, my interior was a disaster. AJ\'s interior detail package made it look and smell brand new again. Highly recommend!',
    rating: 5,
  },
  {
    name: 'David R.',
    role: 'Porsche 911 Owner',
    text: 'The paint correction was flawless. He removed years of swirl marks and the 12-month sealant is holding up perfectly.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
        >
          Client <span className="text-accent">Reviews</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          Don't just take our word for it. See what our clients have to say.
        </motion.p>
      </div>

      <div className="flex md:grid md:grid-cols-3 gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card rounded-3xl p-8 min-w-[85vw] md:min-w-0 snap-center relative hover-target"
          >
            <Quote className="absolute top-6 right-6 text-white/10" size={48} />
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-accent text-accent" />
              ))}
            </div>
            <p className="text-gray-300 mb-8 italic relative z-10">"{testimonial.text}"</p>
            <div>
              <h4 className="font-bold text-white">{testimonial.name}</h4>
              <p className="text-sm text-gray-500">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
