import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { DollarSign, TrendingUp, Shield, Sprout } from 'lucide-react';

const features = [
  {
    icon: DollarSign,
    title: 'Interest-Free Operations',
    description: 'Transactions structured without riba (interest), using alternative financing mechanisms compliant with Shariah principles.',
  },
  {
    icon: TrendingUp,
    title: 'Risk-Return Sharing',
    description: 'Financial arrangements based on shared participation in profits and losses between institution and customer.',
  },
  {
    icon: Shield,
    title: 'Asset-Backed Structure',
    description: 'Financing tied to tangible assets or services, reducing exposure to purely speculative transactions.',
  },
  {
    icon: Sprout,
    title: 'Sector Restrictions',
    description: 'Investment limited to permissible (halal) business activities as defined by Islamic jurisprudence.',
  },
];

export default function WhatIsIslamicBanking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="what" className="py-20 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Explanation */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              What Is Islamic Banking?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              A financial system operating in accordance with Shariah (Islamic law), characterized by distinct operational and investment principles.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Key distinctions from conventional banking include prohibition of interest (riba), excessive uncertainty (gharar), and investment in certain business sectors.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Core mechanisms include profit-sharing arrangements, asset-backed financing, and adherence to permissible investment criteria.
            </p>
          </motion.div>

          {/* Right: Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="bg-white/40 dark:bg-white/5 border border-slate-200/40 dark:border-white/10 rounded-2xl p-6 hover:shadow-md transition-all h-full backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-lg bg-[#0f766e]/10 dark:bg-[#14b8a6]/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-[#0f766e] dark:text-[#14b8a6]" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
