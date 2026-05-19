import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/react-app/components/ui/button';

export default function Hero() {
  const scrollToLearnMore = () => {
    const element = document.querySelector('#problem');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 100% 50% at 50% 100%, rgba(244, 162, 97, 0.07) 0%, transparent 50%), #f4f3ef'
      }}
    >
      {/* Dark mode gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800 dark:block hidden" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Why India Needs
            <br />
            <span className="text-[#0f766e]">
              Islamic Banking
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          Examining the absence of Shariah-compliant banking infrastructure in India and its implications for financial inclusion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Button
            size="lg"
            onClick={scrollToLearnMore}
            className="bg-gradient-to-r from-[#0f766e] to-[#14b8a6] text-white hover:from-[#0d6660] hover:to-[#0f9488] text-lg px-8 py-6 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            Explore Analysis
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToLearnMore}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-400 transition-colors"
        >
          <ChevronDown className="w-7 h-7" />
        </motion.button>
      </motion.div>
    </section>
  );
}
