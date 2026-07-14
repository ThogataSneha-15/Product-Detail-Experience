import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'How long does shipping take and how much does it cost?',
    answer: 'Standard shipping is completely free for all orders over ₹4,000. Once processed, orders arrive within 2-3 business days. Expedited shipping is available at checkout for a small fee.'
  },
  {
    question: 'What is your return and refund policy?',
    answer: 'We offer a 30-day hassle-free return policy. If you are not completely satisfied with your purchase, you can return the unused item in its original packaging for a full refund.'
  },
  {
    question: 'Are payments secure on this platform?',
    answer: 'Yes! All transactions are encrypted using secure SSL connections and we support major credit cards and digital wallets (Apple Pay, Google Pay, PayPal) to guarantee absolute security.'
  },
  {
    question: 'Does this product come with a manufacturer warranty?',
    answer: 'Yes, most of our products include a standard 1-year manufacturer warranty. Specific warranty details are listed in the Technical Specifications section of each product page.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx} 
            className="border border-neutral-200/80 rounded-2xl bg-white overflow-hidden shadow-xs hover:border-neutral-300 transition-colors"
          >
            <button
              onClick={() => toggleAccordion(idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between text-left px-5 py-4 font-semibold text-sm sm:text-base text-neutral-800 focus:outline-none cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-350 ${isOpen ? 'rotate-180 text-indigo-650' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                  <div className="px-5 pb-4 text-sm text-neutral-550 leading-relaxed border-t border-neutral-100/50 pt-3 bg-neutral-50/20">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
