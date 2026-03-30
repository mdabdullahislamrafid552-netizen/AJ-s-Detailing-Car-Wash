import { motion } from 'motion/react';
import { CheckCircle2, Star } from 'lucide-react';

const packages = [
  {
    name: 'Detailed Wash',
    price: '100',
    description: 'Essential exterior and interior maintenance.',
    features: [
      'Foam bath',
      'Wheel & tire cleaning',
      'Ceramic wax',
      'Trim & tire dressing',
      'Window cleaning',
      'Thorough vacuum',
      'Interior wipe down',
      'Door jambs cleaned',
      'Optional dressing',
    ],
    highlight: false,
  },
  {
    name: 'Interior Detail',
    price: '225',
    description: 'Deep cleaning and restoration for your cabin.',
    features: [
      'Thorough vacuum',
      'Fabric shampoo',
      'Stain removal & extraction',
      'Surface decontamination',
      'Steam cleaning',
      'Window cleaning',
      'Interior conditioner',
      'Door jambs',
    ],
    highlight: false,
  },
  {
    name: 'Gold Package',
    price: '300',
    description: 'Full Interior + Exterior comprehensive detail.',
    features: [
      'Everything in Detailed Wash PLUS:',
      'Surface detailing',
      'Deep cleaning cracks & crevices',
      'Fabric shampoo',
      'Steam cleaning',
      'Stain removal',
      'Interior conditioning',
    ],
    highlight: true,
  },
  {
    name: 'Polishing Package',
    price: '250',
    description: 'Restore shine and protect your paint.',
    features: [
      'Foam bath & Wheel cleaning',
      'Tire & trim dressing',
      'Window cleaning',
      'One-step paint correction (50–70% defects)',
      '12-month sealant',
      'Door jambs',
      'Light interior cleaning',
    ],
    highlight: false,
  },
];

const addOns = [
  { name: 'Engine Bay Detail', price: '30' },
  { name: 'Trunk Shampoo', price: '30' },
  { name: 'Headliner Shampoo', price: '30' },
  { name: 'Headlight Restoration', price: '65' },
  { name: '100% Odor Elimination', price: '30' },
  { name: 'Leather Conditioner', price: '20' },
  { name: 'Clay Bar Treatment', price: '40' },
  { name: '6–12 Month Sealant', price: '30' },
  { name: 'Truck Bed Spray Down', price: '15' },
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
        >
          Detail <span className="text-accent">Packages</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          Choose the perfect level of care for your vehicle. Pricing varies based on vehicle size & condition.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {packages.map((pkg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative rounded-3xl p-8 flex flex-col h-full ${
              pkg.highlight
                ? 'bg-gradient-to-b from-accent/20 to-black border border-accent/50 box-glow'
                : 'glass-card'
            }`}
          >
            {pkg.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Star size={12} className="fill-white" /> Most Popular
              </div>
            )}
            <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
            <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{pkg.description}</p>
            <div className="mb-8">
              <span className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Starting at</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-accent">$</span>
                <span className="text-5xl font-black">{pkg.price}</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              {pkg.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`w-full py-4 rounded-xl font-bold text-center transition-all active:scale-95 hover-target ${
                pkg.highlight
                  ? 'bg-accent hover:bg-accent-hover text-white'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              Book Now
            </a>
          </motion.div>
        ))}
      </div>

      {/* Add-Ons Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-3xl p-8 md:p-12"
      >
        <div className="text-center mb-10">
          <h3 className="text-3xl font-black uppercase tracking-tight mb-2">
            Add-On <span className="text-accent">Services</span>
          </h3>
          <p className="text-gray-400">Customize your detail with our specialized add-ons.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {addOns.map((addon, index) => (
            <div key={index} className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-medium text-gray-300">{addon.name}</span>
              <span className="font-bold text-accent">${addon.price}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
