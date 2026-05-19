import { Twitter, Linkedin, Mail, Github } from 'lucide-react';

const footerLinks = {
  About: ['Mission', 'Team', 'Contact'],
  Resources: ['Blog', 'Research Papers', 'FAQs'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Disclaimer'],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-bold text-[#0f766e] dark:text-[#14b8a6] mb-4">
              Islamic Finance Insight – India
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Research and analysis on Islamic banking policy and financial systems in India.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-600 dark:text-slate-400 hover:text-[#0f766e] dark:hover:text-[#14b8a6] text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-slate-200 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 sm:mb-0">
            © 2024 Islamic Finance Insight – India. All rights reserved.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#0f766e]/10 dark:hover:bg-[#14b8a6]/10 flex items-center justify-center transition-colors"
              >
                <social.icon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
