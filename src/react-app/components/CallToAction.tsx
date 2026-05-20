import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Button } from '@/react-app/components/ui/button';
import { Input } from '@/react-app/components/ui/input';
import { Send } from 'lucide-react';

export default function CallToAction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage('Successfully subscribed!');
        setEmail('');
      } else {
        setMessage('Something went wrong.');
      }
    } catch (error) {
      setMessage('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 sm:py-32 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Further Research
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Subscribe for updates on policy developments and analysis of Islamic banking in India.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8"
          >
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 w-full">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-white/30 backdrop-blur-sm dark:bg-white/5 border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 h-12 text-base rounded-xl"
              />
              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="bg-gradient-to-r from-[#0f766e] to-[#14b8a6] text-white hover:from-[#0d6660] hover:to-[#0f9488] h-12 px-8 rounded-xl shadow-sm"
              >
                <Send className="w-4 h-4 mr-2" />
                {loading ? 'Sending...' : 'Get Updates'}
              </Button>
            </form>
            {message && (
              <p className="text-sm mt-2 text-center text-slate-600 dark:text-slate-400">
                {message}
              </p>
            )}
          </motion.div>

          <p className="text-slate-500 dark:text-slate-400 text-sm mt-8">
            Receive research briefs and policy analysis on Islamic finance developments
          </p>
        </motion.div>
      </div>
    </section>
  );
}
