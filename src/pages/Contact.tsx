import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <div className="bg-[#f5f2ed] min-h-screen pt-32 pb-20 text-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <h1 className="font-serif text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-tight text-[#0a0a0a] mb-8">
              {t('contact.title1')}<br/>
              <span className="italic text-[#B8905B] font-light">{t('contact.title2')}</span>
            </h1>
            <div className="w-[1px] h-24 bg-[#0a0a0a]/20 mx-auto my-12"></div>
            <p className="text-[#2c2c2c] text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto font-serif">
              {t('contact.desc')}
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 border-t border-[#0a0a0a]/10 pt-16">
          {/* Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-8">{t('contact.hq.title')}</h3>
            <h2 className="text-4xl font-serif font-light leading-tight mb-12" dangerouslySetInnerHTML={{ __html: t('contact.hq.addr') }}>
            </h2>
            
            <div className="space-y-12 mb-12">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-2">{t('contact.hq.phone')}</h4>
                <p className="text-2xl font-serif">+251 11 123 4567</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-2">{t('contact.hq.email')}</h4>
                <p className="text-2xl font-serif">info@opsa.edu.et</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-2">{t('contact.hq.hours')}</h4>
                <p className="text-[#2c2c2c] font-medium" dangerouslySetInnerHTML={{ __html: t('contact.hq.hours.val') }}></p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="bg-[#111C2C] text-[#f5f2ed] p-12 lg:p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[#f5f2ed]/5 mix-blend-overlay pointer-events-none noise-overlay"></div>
            
            <form className="relative z-10 flex flex-col h-full justify-between gap-12" onSubmit={(e) => e.preventDefault()}>
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B8905B] mb-8">{t('contact.form.title')}</h3>
                
                <div className="space-y-8">
                  <div className="relative">
                    <input 
                      type="text" 
                      id="name"
                      className="w-full bg-transparent border-b border-[#f5f2ed]/20 pb-2 text-[#f5f2ed] focus:outline-none focus:border-[#B8905B] transition-colors peer placeholder-transparent"
                      placeholder={t('contact.form.name')}
                    />
                    <label htmlFor="name" className="absolute left-0 top-0 text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed]/50 -translate-y-5 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-focus:-translate-y-5 peer-focus:text-[11px] peer-focus:text-[#B8905B]">{t('contact.form.name')}</label>
                  </div>
                  
                  <div className="relative mt-8">
                    <input 
                      type="email" 
                      id="email"
                      className="w-full bg-transparent border-b border-[#f5f2ed]/20 pb-2 text-[#f5f2ed] focus:outline-none focus:border-[#B8905B] transition-colors peer placeholder-transparent"
                      placeholder={t('contact.form.email')}
                    />
                    <label htmlFor="email" className="absolute left-0 top-0 text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed]/50 -translate-y-5 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-focus:-translate-y-5 peer-focus:text-[11px] peer-focus:text-[#B8905B]">{t('contact.form.email')}</label>
                  </div>

                  <div className="relative mt-8">
                    <textarea 
                      id="message"
                      rows={3}
                      className="w-full bg-transparent border-b border-[#f5f2ed]/20 pb-2 text-[#f5f2ed] focus:outline-none focus:border-[#B8905B] transition-colors peer placeholder-transparent resize-none"
                      placeholder={t('contact.form.message')}
                    ></textarea>
                    <label htmlFor="message" className="absolute left-0 top-0 text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed]/50 -translate-y-5 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-focus:-translate-y-5 peer-focus:text-[11px] peer-focus:text-[#B8905B]">{t('contact.form.message')}</label>
                  </div>
                </div>
              </div>

              <button className="group flex items-center justify-between text-[#B8905B] border-t border-[#f5f2ed]/10 pt-8 uppercase tracking-[0.15em] text-xs font-bold w-full hover:text-[#DFCDAE] transition-colors mt-8">
                <span>{t('contact.form.btn')}</span>
                <div className="w-10 h-10 rounded-full border border-[#B8905B] flex items-center justify-center group-hover:bg-[#B8905B] group-hover:text-[#111C2C] transition-all duration-500">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
