import { ArrowRight, Check, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import MemberRegistrationModal from '../components/MemberRegistrationModal';

const AccordionItem: React.FC<{ faq: any, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-[#0a0a0a]/10 last:border-0 overflow-hidden">
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 cursor-pointer text-left group"
      >
        <h4 className={`font-serif text-xl md:text-2xl pr-8 transition-colors duration-300 ${isOpen ? 'text-[#B8905B]' : 'text-[#0a0a0a] group-hover:text-[#B8905B]'}`}>
          {faq.q}
        </h4>
        <motion.span 
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
          className={`shrink-0 transition-colors duration-300 ${isOpen ? 'text-[#B8905B]' : 'text-[#0a0a0a] group-hover:text-[#B8905B]'}`}
        >
          <Plus size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
          >
            <p className="text-[#666666] pb-6 leading-relaxed text-sm md:text-base font-medium max-w-3xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const faqs = [
    { q: t('membership.faq.1.q'), a: t('membership.faq.1.a') },
    { q: t('membership.faq.2.q'), a: t('membership.faq.2.a') },
    { q: t('membership.faq.3.q'), a: t('membership.faq.3.a') },
    { q: t('membership.faq.4.q'), a: t('membership.faq.4.a') }
  ];

  return (
    <div className="space-y-0 border-y border-[#0a0a0a]/10">
      {faqs.map((faq, i) => (
        <AccordionItem 
          key={i} 
          faq={faq} 
          isOpen={openIndex === i} 
          onClick={() => setOpenIndex(openIndex === i ? null : i)} 
        />
      ))}
    </div>
  );
}

export default function Membership() {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div className="bg-[#f5f2ed] min-h-screen pt-32 pb-20 text-[#0a0a0a]">
      <MemberRegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <h1 className="font-serif text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-tight text-[#0a0a0a] mb-8">
              {t('membership.title1')} <br/>
              <span className="italic text-[#B8905B] font-light">{t('membership.title2')}</span>
            </h1>
            <div className="w-[1px] h-24 bg-[#0a0a0a]/20 mx-auto my-12"></div>
            <p className="text-[#2c2c2c] text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto font-serif">
              {t('membership.desc')}
            </p>
          </motion.div>
        </div>

        {/* Requirements & Benefits */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 mb-32 border-t border-[#0a0a0a]/10 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-8">{t('membership.privileges.title')}</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight mb-12">
              {t('membership.privileges.desc')}
            </h2>
            
            <ul className="space-y-8">
              {[
                t('membership.privileges.1'),
                t('membership.privileges.2'),
                t('membership.privileges.3'),
                t('membership.privileges.4'),
                t('membership.privileges.5')
              ].map((benefit, i) => (
                <li key={i} className="flex items-start gap-6 border-b border-[#0a0a0a]/5 pb-8 last:border-0">
                  <div className="mt-1">
                    <Check size={18} className="text-[#B8905B]" />
                  </div>
                  <p className="text-[#2c2c2c] font-medium leading-relaxed">
                    {benefit}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="bg-[#111C2C] text-[#f5f2ed] p-12 lg:p-16 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-[#f5f2ed]/5 mix-blend-overlay pointer-events-none noise-overlay"></div>
                        <div className="relative z-10">
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B8905B] mb-8">{t('membership.criteria.title')}</h3>
              <h2 className="text-3xl md:text-4xl font-serif font-light leading-tight mb-8">
                {t('membership.criteria.desc')}
              </h2>
              
              <ul className="space-y-6 mb-16 text-[#f5f2ed]/70 font-medium font-sans">
                <li className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-[#B8905B]"></div> {t('membership.criteria.1')}</li>
                <li className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-[#B8905B]"></div> {t('membership.criteria.2')}</li>
                <li className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-[#B8905B]"></div> {t('membership.criteria.3')}</li>
                <li className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-[#B8905B]"></div> {t('membership.criteria.4')}</li>
              </ul>
            </div>
            
            <div className="relative z-10">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="group flex items-center justify-between text-[#B8905B] border-t border-[#f5f2ed]/10 pt-8 uppercase tracking-[0.15em] text-xs font-bold w-full hover:text-[#DFCDAE] transition-colors"
              >
                <span>{t('membership.enrollment.btn')}</span>
                <div className="w-10 h-10 rounded-full border border-[#B8905B] flex items-center justify-center group-hover:bg-[#B8905B] group-hover:text-[#111C2C] transition-all duration-500">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Process */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
             hidden: { opacity: 0 },
             visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="mb-32 pt-16 border-t border-[#0a0a0a]/10"
        >
          <div className="text-center mb-16">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-4">{t('membership.workflow.title')}</h3>
            <h2 className="font-serif text-4xl md:text-6xl font-light italic">{t('membership.workflow.subtitle')}</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
             {[
               { step: t('membership.workflow.1.step'), title: t('membership.workflow.1.title'), desc: t('membership.workflow.1.desc') },
               { step: t('membership.workflow.2.step'), title: t('membership.workflow.2.title'), desc: t('membership.workflow.2.desc') },
               { step: t('membership.workflow.3.step'), title: t('membership.workflow.3.title'), desc: t('membership.workflow.3.desc') },
               { step: t('membership.workflow.4.step'), title: t('membership.workflow.4.title'), desc: t('membership.workflow.4.desc') },
             ].map((item, i) => (
                <motion.div 
                  key={i} 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                  }}
                  className="relative pt-8 border-t border-[#0a0a0a]/10 group"
                >
                  <div className="absolute top-0 left-0 w-0 h-px bg-[#B8905B] transition-all duration-700 group-hover:w-full"></div>
                  <div className="text-[#B8905B] font-serif text-3xl mb-6 font-light">{item.step}.</div>
                  <h4 className="font-serif text-2xl mb-4 text-[#0a0a0a]">{item.title}</h4>
                  <p className="text-[#666666] text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
             ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto pt-16 border-t border-[#0a0a0a]/10"
        >
          <div className="text-center mb-16">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-4">{t('membership.faq.title')}</h3>
            <h2 className="font-serif text-4xl md:text-5xl font-light italic">{t('membership.faq.subtitle')}</h2>
          </div>
          
          <FAQAccordion />
        </motion.div>

      </div>
    </div>
  );
}
