import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Users, TrendingUp, Award, Briefcase } from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: 'Market Access',
    description: 'Potential expansion of formal banking participation among religiously observant populations currently underbanked.',
  },
  {
    icon: TrendingUp,
    title: 'Cross-Border Capital',
    description: 'Possible attraction of Shariah-compliant investment flows from Gulf Cooperation Council economies.',
  },
  {
    icon: Award,
    title: 'Alternative Framework',
    description: 'Diversification of banking models with distinct risk-sharing and asset-backed financing structures.',
  },
  {
    icon: Briefcase,
    title: 'MSME Financing',
    description: 'Additional financing channels for small and medium enterprises through profit-sharing arrangements.',
  },
];

const stats = [
  { value: 200, suffix: 'M+', label: 'Addressable Population' },
  { value: 50, suffix: 'B+', label: 'Estimated Investment (USD)' },
  { value: 30, suffix: '%', label: 'Projected MSME Impact' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-5xl font-bold text-[#0f766e] dark:text-[#14b8a6]">
      {count}{suffix}
    </div>
  );
}

export default function WhyIndiaNeedsIt() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why" className="py-20 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Why It Matters
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Evaluating economic implications beyond regulatory compliance
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className="grid sm:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-200/50 dark:border-emerald-800/30 rounded-2xl p-8 text-center backdrop-blur-sm"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-slate-600 dark:text-slate-400 mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <div className="bg-white/40 dark:bg-white/5 border border-slate-200/40 dark:border-white/10 rounded-2xl p-6 h-full hover:shadow-md transition-all backdrop-blur-sm">
                <div className="w-12 h-12 rounded-lg bg-[#0f766e]/10 dark:bg-[#14b8a6]/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-[#0f766e] dark:text-[#14b8a6]" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">{benefit.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
