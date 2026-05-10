import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, BookOpen, Shield, ShieldCheck, Target, Quote, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const { t } = useLanguage();

  return (
    <div className="bg-[#f5f2ed] min-h-screen text-[#0a0a0a]">
      {/* 1. HERO - Premium Cinematic Reveal */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-32 pb-16 overflow-hidden bg-[#050505]">
        <motion.div 
          style={{ y, scale: useTransform(scrollYProgress, [0, 1], [1, 1.1]) }}
          initial={{ scale: 1.1, opacity: 0, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="absolute inset-0 w-full h-[120%]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/40 to-[#0a0a0a]/80 z-10"></div>
          <div className="absolute inset-0 bg-[#B8905B]/10 z-10 mix-blend-overlay"></div>
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80" 
            alt="Educational Architecture"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 xl:px-12 flex flex-col items-center justify-center min-h-[70vh]">
          
          <div className="overflow-hidden mb-12">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
              className="w-20 h-20 md:w-28 md:h-28 mx-auto rounded-full overflow-hidden border border-[#ffffff]/10 shadow-[0_0_40px_rgba(184,144,91,0.2)] relative"
            >
              <img src="/logo.jpg" alt="OPSA Logo" className="w-full h-full object-cover relative z-0" />
            </motion.div>
          </div>
          
          <div className="text-center relative">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
                className="font-serif leading-[0.85] tracking-tight text-[#f5f2ed] text-[60px] md:text-[100px] lg:text-[140px] uppercase"
              >
                {t('home.hero.title1')}
              </motion.h1>
            </div>
            <div className="overflow-hidden -mt-2 md:-mt-4">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
                className="font-serif leading-[0.85] tracking-tight text-[#f5f2ed] text-[50px] md:text-[90px] lg:text-[120px] uppercase flex flex-wrap items-center justify-center gap-4 md:gap-8"
              >
                <span className="italic text-[#B8905B] font-light lowercase text-[90px] md:text-[150px] lg:text-[190px] -translate-y-2 md:-translate-y-4">{t('home.hero.title2.the')}</span>
                {t('home.hero.title2.standard')}
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="mt-16 md:mt-24 flex flex-col items-center"
          >
            <p className="text-[#f5f2ed]/70 text-sm md:text-base font-medium tracking-[0.2em] uppercase max-w-xl mx-auto text-center mb-12 leading-relaxed">
              {t('home.hero.desc')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/membership" className="group relative px-10 py-5 bg-[#B8905B] text-[#fff] rounded-none uppercase text-xs tracking-[0.2em] font-bold overflow-hidden">
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">Apply for Membership</span>
                <div className="absolute inset-0 h-full w-0 bg-[#0a0a0a] transition-all duration-500 ease-out group-hover:w-full z-0"></div>
              </Link>
              <Link to="/about" className="group px-10 py-5 border border-[#f5f2ed]/20 text-[#f5f2ed] rounded-none uppercase text-xs tracking-[0.2em] font-bold hover:border-[#f5f2ed] transition-colors duration-500 backdrop-blur-sm flex items-center gap-4">
                Discover OPSA
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 right-6 md:right-12 flex flex-col items-center gap-4 z-20"
        >
          <span className="text-[#f5f2ed]/40 text-[9px] uppercase tracking-[0.4em] font-bold [writing-mode:vertical-rl] rotate-180">Discover</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-16 bg-gradient-to-b from-[#B8905B] to-transparent"
          ></motion.div>
        </motion.div>
      </section>

      {/* 2. ALLIANCE NETWORK & EDITORIAL STATS */}
      <section className="py-24 xl:py-32 bg-[#0a0a0a] text-[#f5f2ed] border-b border-[#f5f2ed]/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B8905B] mb-6">{t('home.stats.focus')}</h3>
              <h2 className="font-serif text-5xl lg:text-7xl font-light mb-8 leading-tight">
                {t('home.stats.title1')} <br/><span className="italic">{t('home.stats.title2')}</span>
              </h2>
              <p className="text-[#f5f2ed]/60 text-lg font-medium leading-relaxed max-w-lg mb-12">
                {t('home.stats.desc')}
              </p>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  visible: { transition: { staggerChildren: 0.15 } }
                }}
                className="grid grid-cols-2 gap-x-12 gap-y-12"
              >
                {[
                  { stat: "240+", label: "Academic Institutions" },
                  { stat: "14", label: "Regions Covered" },
                  { stat: "01", label: "Unified Vision" },
                  { stat: "12", label: "Years Leading" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } }
                    }}
                    className="border-l-2 border-[#B8905B]/30 pl-6 group hover:border-[#B8905B] transition-all duration-500 hover:pl-8 cursor-default"
                  >
                    <motion.div 
                      className="font-serif text-4xl lg:text-5xl font-light text-[#f5f2ed] mb-2 inline-block group-hover:text-[#B8905B] transition-colors duration-500"
                    >
                      {item.stat}
                    </motion.div>
                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#f5f2ed]/50 group-hover:text-[#f5f2ed] transition-colors duration-500">{item.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
              className="relative h-[600px] bg-[#111] overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[#B8905B]/10 mix-blend-overlay z-10"></div>
               <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                  src="https://images.unsplash.com/photo-1577969894212-be20deec7da1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Architectural Columns" 
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent z-20">
                 <p className="font-serif text-2xl italic text-[#f5f2ed]">{t('home.stats.img_text')}</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2.5 LATEST DIRECTIVES & INITIATIVES */}
      <section className="py-24 xl:py-32 bg-[#f5f2ed] border-y border-[#0a0a0a]/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-4">{t('home.initiatives.focus')}</h3>
              <h2 className="font-serif text-4xl lg:text-6xl font-light">{t('home.initiatives.title1')} <span className="italic text-[#B8905B]">{t('home.initiatives.title2')}</span></h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            >
               <button className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] font-bold text-[#0a0a0a] group">
                 {t('home.initiatives.btn')}
                 <div className="w-8 h-8 rounded-full border border-[#0a0a0a]/20 flex items-center justify-center group-hover:border-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-[#f5f2ed] transition-colors duration-300">
                   <ArrowRight size={14} />
                 </div>
               </button>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: t('home.init.1.label'), title: t('home.init.1.title'), desc: t('home.init.1.desc') },
              { label: t('home.init.2.label'), title: t('home.init.2.title'), desc: t('home.init.2.desc') },
              { label: t('home.init.3.label'), title: t('home.init.3.title'), desc: t('home.init.3.desc') }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.19, 1, 0.22, 1] }}
                className="group border border-[#0a0a0a]/10 bg-white p-10 hover:shadow-2xl hover:border-transparent transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[320px] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#B8905B]/0 to-[#B8905B]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#B8905B] mb-6">{item.label}</div>
                  <h3 className="font-serif text-3xl mb-4 group-hover:text-[#B8905B] transition-colors duration-500">{item.title}</h3>
                  <p className="text-[#666666] text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
                <div className="relative z-10 mt-8 w-10 h-10 rounded-full border border-[#0a0a0a]/10 flex items-center justify-center group-hover:bg-[#B8905B] group-hover:border-[#B8905B] group-hover:text-white transition-colors duration-500">
                  <span className="text-xl leading-none font-light">+</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* 3. PREMIUM EDITORIAL BENEFITS */}
      <section className="py-24 xl:py-40 bg-[#111C2C] text-[#f5f2ed] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="lg:w-1/3 lg:sticky lg:top-32"
            >
              <h2 className="font-serif text-5xl lg:text-7xl font-light mb-8 italic">{t('home.membership.title')}</h2>
              <p className="text-[#f5f2ed]/60 text-lg font-medium leading-relaxed">
                {t('home.membership.desc')}
              </p>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
              }}
              className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
            >
              {[
                { icon: <Target className="w-8 h-8 font-light" />, title: t('home.mem.1.title'), desc: t('home.mem.1.desc') },
                { icon: <ShieldCheck className="w-8 h-8 font-light" />, title: t('home.mem.2.title'), desc: t('home.mem.2.desc') },
                { icon: <BookOpen className="w-8 h-8 font-light" />, title: t('home.mem.3.title'), desc: t('home.mem.3.desc') }
              ].map((benefit, i) => (
                <motion.div 
                  key={i} 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } }
                  }}
                  className="group border-t border-[#f5f2ed]/10 pt-10 cursor-pointer"
                >
                  <div className="text-[#B8905B] mb-8 transform group-hover:scale-110 transition-transform duration-500 origin-left">
                    {benefit.icon}
                  </div>
                  <h3 className="font-serif text-3xl mb-4 font-light text-[#f5f2ed] group-hover:text-[#B8905B] transition-colors duration-500">
                    {benefit.title}
                  </h3>
                  <p className="text-[#f5f2ed]/60 text-sm font-medium leading-relaxed">
                    {benefit.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3.5 DIGITAL ECOSYSTEM (MMIS) */}
      <section className="py-24 xl:py-32 bg-[#B8905B] text-[#f5f2ed] overflow-hidden relative">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="order-2 lg:order-1 relative aspect-square md:aspect-video lg:aspect-square bg-[#0a0a0a] shadow-2xl overflow-hidden group"
            >
               <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Digital Infrastructure" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-700"
               />
               <div className="absolute inset-0 border-[1px] border-white/10 m-4 pointer-events-none"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="order-1 lg:order-2"
            >
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#0a0a0a] mb-6">{t('home.mmis.focus')}</h3>
              <h2 className="font-serif text-5xl lg:text-7xl font-light mb-8 leading-tight">
                {t('home.mmis.title1')} <span className="italic">{t('home.mmis.title2')}</span>
              </h2>
              <p className="text-[#f5f2ed]/80 text-lg font-medium leading-relaxed max-w-lg mb-12">
                {t('home.mmis.desc')}
              </p>
              
              <ul className="space-y-6">
                {[
                  t('home.mmis.feat1'),
                  t('home.mmis.feat2'),
                  t('home.mmis.feat3')
                ].map((feature, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
                    className="flex items-center gap-4 text-[#0a0a0a] font-bold text-sm tracking-wide"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#0a0a0a] text-[#B8905B] flex items-center justify-center shrink-0">
                      <Shield size={12} />
                    </div>
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PRESIDENT'S MESSAGE */}
      <section className="py-24 xl:py-32 bg-[#EAE6DF] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-32">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
              className="md:w-1/2 relative group"
            >
              <Quote size={80} className="text-[#B8905B] absolute -top-10 -left-10 opacity-20 transform -rotate-6 group-hover:-translate-y-2 group-hover:rotate-0 transition-all duration-700" />
              <div className="w-full aspect-[4/5] object-cover bg-[#0a0a0a] grayscale relative z-10 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="President" 
                  className="w-full h-full object-cover mix-blend-luminosity opacity-80"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-[50%] border-r border-b border-[#0a0a0a] transform group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-700"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
              className="md:w-1/2 space-y-8"
            >
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666]">{t('home.president.focus')}</h3>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl font-light leading-snug">
                {t('home.president.quote')}
              </p>
              <div>
                <p className="font-bold text-[#0a0a0a] uppercase tracking-[0.1em] text-sm">{t('home.president.name')}</p>
                <p className="text-[#666666] text-xs uppercase tracking-[0.1em] mt-1">{t('home.president.title')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. NEWS / INITIATIVES */}
      <section className="py-24 xl:py-32 border-y border-[#0a0a0a]/10 bg-[#f5f2ed]">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
          <div className="flex justify-between items-end mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl font-light">{t('home.news.title1')}<br/><span className="text-[#B8905B] italic">{t('home.news.title2')}</span></h2>
            <Link to="#" className="hidden md:flex items-center gap-4 text-xs uppercase tracking-[0.2em] font-bold text-[#666666] hover:text-[#0a0a0a] transition-colors pb-4">
              {t('home.news.btn')} <ArrowRight size={14} />
            </Link>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[
              {
                date: t('home.news.1.date'),
                title: t('home.news.1.title'),
                category: t('home.news.1.cat'),
                image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
              },
              {
                date: t('home.news.2.date'),
                title: t('home.news.2.title'),
                category: t('home.news.2.cat'),
                image: "https://images.unsplash.com/photo-1507537509458-b8312d311b33?auto=format&fit=crop&q=80&w=800"
              },
              {
                date: t('home.news.3.date'),
                title: t('home.news.3.title'),
                category: t('home.news.3.cat'),
                image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800"
              }
            ].map((news, i) => (
              <motion.div 
                key={i} 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } }
                }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden aspect-[4/3] mb-6 bg-[#0a0a0a]/5 relative">
                   <div className="absolute inset-0 bg-[#0a0a0a]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                     <motion.div 
                       initial={{ scale: 0.8, rotate: -90, opacity: 0 }}
                       whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                       whileHover={{ scale: 1.1 }}
                       transition={{ duration: 0.5, ease: "backOut" }}
                       className="w-12 h-12 rounded-full border border-white/60 flex items-center justify-center text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100"
                     >
                       <ArrowRight size={16} className="-rotate-45" />
                     </motion.div>
                   </div>
                   <div className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply transition-transform duration-700 group-hover:scale-110" style={{
                     backgroundImage: `url(${news.image})`,
                     backgroundSize: 'cover',
                     backgroundPosition: 'center'
                   }}></div>
                </div>
                <div className="flex items-center justify-between mb-4 text-[10px] uppercase tracking-[0.2em] font-bold text-[#666666]">
                  <span>{news.category}</span>
                  <span className="text-[#B8905B]">{news.date}</span>
                </div>
                <h3 className="font-serif text-xl font-medium leading-snug group-hover:text-[#B8905B] transition-colors">{news.title}</h3>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-12 md:hidden flex justify-center">
             <Link to="#" className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] font-bold text-[#666666] hover:text-[#0a0a0a] transition-colors">
              {t('home.news.btn')} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. STATEMENT CTA */}
      <section className="py-32 xl:py-48 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <span className="font-serif text-[400px] italic leading-none whitespace-nowrap">OPSA</span>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="font-serif text-5xl md:text-7xl mb-12 text-[#0a0a0a] tracking-tight">
            {t('home.cta.title')}
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="px-10 py-5 bg-[#0a0a0a] text-[#f5f2ed] rounded-none uppercase text-xs tracking-[0.2em] font-bold hover:bg-[#B8905B] transition-colors duration-500">
              {t('home.cta.btn1')}
            </Link>
            <Link to="/membership" className="px-10 py-5 border border-[#0a0a0a] text-[#0a0a0a] rounded-none uppercase text-xs tracking-[0.2em] font-bold hover:bg-[#0a0a0a] hover:text-[#f5f2ed] transition-colors duration-500">
              {t('home.cta.btn2')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
