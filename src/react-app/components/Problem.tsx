import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Building2, TrendingDown } from 'lucide-react';

const problems = [
  {
    icon: Users,
    title: 'Demographic Context',
    description: 'India has over 200 million Muslims, representing one of the world\'s largest Muslim populations, yet lacks dedicated Shariah-compliant banking infrastructure.',
  },
  {
    icon: Building2,
    title: 'Institutional Absence',
    description: 'No full-fledged Islamic banks currently operate in India, creating a structural gap in the financial services landscape.',
  },
  {
    icon: TrendingDown,
    title: 'Access Barriers',
    description: 'Interest-based conventional banking creates participation constraints for religiously observant populations, limiting formal financial system access.',
  },
];

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="problem" className="py-20 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            The Gap
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Structural absence of Shariah-compliant banking in India
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="bg-white/40 dark:bg-white/5 border border-slate-200/40 dark:border-white/10 rounded-2xl p-8 h-full hover:shadow-md transition-all backdrop-blur-sm">
                <div className="w-14 h-14 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-6">
                  <problem.icon className="w-7 h-7 text-[#0f766e] dark:text-[#14b8a6]" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">{problem.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
