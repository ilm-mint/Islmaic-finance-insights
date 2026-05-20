import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe } from 'lucide-react';

const countries = [
  {
    name: 'Malaysia',
    flag: 'https://flagcdn.com/w320/my.png',
    stat: '$200B+',
    label: 'Islamic Banking Assets',
    description: 'Established comprehensive dual-banking system with significant market penetration and regulatory framework.',
  },
  {
    name: 'UAE',
    flag: 'https://flagcdn.com/w320/ae.png',
    stat: '$150B+',
    label: 'Shariah-Compliant Assets',
    description: 'Major financial centers in Dubai and Abu Dhabi host substantial Islamic banking operations and infrastructure.',
  },
  {
    name: 'United Kingdom',
    flag: 'https://flagcdn.com/w320/gb.png',
    stat: '25+',
    label: 'Islamic Banks & Windows',
    description: 'Non-Muslim majority jurisdiction that has integrated Islamic banking within existing regulatory architecture.',
  },
];

export default function GlobalExamples() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="examples" className="py-20 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0f766e]/10 dark:bg-[#14b8a6]/10 mb-6">
            <Globe className="w-8 h-8 text-[#0f766e] dark:text-[#14b8a6]" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Global Perspective
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            International jurisdictions with operational Islamic banking systems
          </p>
        </motion.div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="w-full"
            >
              <div className="w-full bg-white/40 dark:bg-white/5 border border-slate-200/40 dark:border-white/10 rounded-2xl p-8 h-full hover:shadow-md transition-all backdrop-blur-sm">
                <div className="mb-6">
                  <img 
                    src={country.flag} 
                    alt={`${country.name} flag`}
                    className="w-28 h-16 object-cover rounded-lg shadow-sm"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">{country.name}</h3>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-[#0f766e] dark:text-[#14b8a6]">
                    {country.stat}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                    {country.label}
                  </p>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {country.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Jurisdictions with varying demographic compositions—including those without Muslim majorities—have successfully integrated Islamic banking into their financial systems through appropriate regulatory frameworks.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
