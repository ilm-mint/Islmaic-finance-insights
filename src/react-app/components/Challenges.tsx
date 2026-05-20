import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Scale, Building, Users2, FileText } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/react-app/components/ui/accordion';

const challenges = [
  {
    icon: Scale,
    title: 'Regulatory Framework',
    description: 'Current banking legislation is structured for conventional interest-based operations. Islamic banking integration would require amendments to existing laws and development of parallel regulatory guidelines.',
  },
  {
    icon: Building,
    title: 'Central Bank Position',
    description: 'The Reserve Bank of India has maintained a cautious stance, citing concerns regarding dual banking system oversight and potential regulatory complexity.',
  },
  {
    icon: Users2,
    title: 'Policy Considerations',
    description: 'Implementation faces sensitivity around religiously-defined financial frameworks within India\'s secular constitutional structure.',
  },
  {
    icon: FileText,
    title: 'Operational Requirements',
    description: 'Establishing Shariah-compliant products necessitates specialized expertise, governance structures, and oversight mechanisms not currently present in the Indian banking ecosystem.',
  },
];

export default function Challenges() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="challenges" className="py-20 sm:py-32 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Challenges
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Key obstacles in the Indian policy landscape
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {challenges.map((challenge, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white/40 dark:bg-white/5 border border-slate-200/40 dark:border-white/10 rounded-2xl px-6 overflow-hidden backdrop-blur-sm"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 rounded-lg bg-[#0f766e]/10 dark:bg-[#14b8a6]/10 flex items-center justify-center flex-shrink-0">
                      <challenge.icon className="w-6 h-6 text-[#0f766e] dark:text-[#14b8a6]" />
                    </div>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">{challenge.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-2 pl-16">
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {challenge.description}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/30 rounded-2xl p-8 text-center"
        >
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            Several jurisdictions including the UK, Singapore, and Kenya have developed regulatory accommodations for Islamic banking within their existing financial systems, providing reference models for policy adaptation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}