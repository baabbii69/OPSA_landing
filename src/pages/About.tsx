import { ArrowRight, History, Users2, Target, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

function CorePrinciples() {
  const [hoverIndex, setHoverIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  const coreValues = [
    { icon: <Target className="w-8 h-8" />, title: t('about.principles.precision.title'), desc: t('about.principles.precision.desc') },
    { icon: <ShieldCheck className="w-8 h-8" />, title: t('about.principles.integrity.title'), desc: t('about.principles.integrity.desc') },
    { icon: <BookOpen className="w-8 h-8" />, title: t('about.principles.pedagogy.title'), desc: t('about.principles.pedagogy.desc') },
    { icon: <Sparkles className="w-8 h-8" />, title: t('about.principles.excellence.title'), desc: t('about.principles.excellence.desc') }
  ];

  return (
    <div className="mb-32">
      <div className="text-center mb-16">
        <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-4">{t('about.principles.title')}</h3>
        <h2 className="font-serif text-4xl md:text-6xl font-light italic">{t('about.principles.subtitle')}</h2>
      </div>
      
      <div className="flex flex-col md:flex-row h-auto md:h-[500px] gap-4 w-full">
        {coreValues.map((value, i) => {
          const isActive = hoverIndex === i;
          return (
            <motion.div
              key={i}
              onHoverStart={() => setHoverIndex(i)}
              onClick={() => setHoverIndex(i)}
              layout
              animate={{ flex: isActive ? 2.5 : 1 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className={`relative overflow-hidden rounded-sm flex flex-col justify-end p-8 cursor-pointer group ${isActive ? 'bg-[#0a0a0a] text-[#f5f2ed]' : 'bg-white text-[#0a0a0a] border border-[#0a0a0a]/10'}`}
            >
              {/* Dynamic Animated Background for Active State */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 z-0 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-[#0a0a0a] z-0"></div>
                    {/* Animated gradient blob */}
                    <motion.div
                      animate={{ 
                        x: [0, 50, -50, 0], 
                        y: [0, -50, 50, 0],
                        scale: [1, 1.2, 0.8, 1]
                      }}
                      transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                      className="absolute -top-1/2 -right-1/2 w-full h-full bg-[#B8905B]/20 rounded-full blur-[100px] mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')] opacity-10 mix-blend-overlay"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative z-10 flex flex-col h-full justify-end">
                <motion.div 
                  layout
                  transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                  className={`flex flex-col gap-4 md:gap-6 ${isActive ? 'items-start' : 'items-center'}`}
                >
                  <motion.div 
                    layout
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                    className={`flex items-center justify-center transition-colors duration-500 ${isActive ? 'w-12 h-12 text-[#B8905B]' : 'w-10 h-10 text-[#0a0a0a]/50 group-hover:text-[#B8905B]'}`}
                  >
                    {value.icon}
                  </motion.div>
                  <motion.h4 
                    layout
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                    className={`font-serif leading-tight whitespace-nowrap m-0 ${isActive ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'}`}
                  >
                    {value.title}
                  </motion.h4>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: isActive ? 1 : 0, height: isActive ? 'auto' : 0 }}
                  transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                  className="overflow-hidden"
                >
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: isActive ? 0 : 20, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                    className="text-[#f5f2ed]/80 font-medium leading-relaxed md:text-lg mt-6"
                  >
                    {value.desc}
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function About() {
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
              {t('about.title1')} <span className="italic text-[#B8905B] font-light">{t('about.title2')}</span>
            </h1>
            <div className="w-[1px] h-24 bg-[#0a0a0a]/20 mx-auto my-12"></div>
            <p className="text-[#2c2c2c] text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto font-serif">
              {t('about.desc')}
            </p>
          </motion.div>
        </div>

        {/* Mission & Vision - Split Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16 mb-32 border-t border-[#0a0a0a]/10 pt-16">
          <div className="pt-8">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-8">{t('about.mission.title')}</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight mb-8">
              {t('about.mission.desc')}
            </h2>
            <p className="text-[#2c2c2c] font-medium leading-relaxed max-w-md">
              {t('about.mission.text')}
            </p>
          </div>

          <div className="pt-8 md:border-l md:border-[#0a0a0a]/10 md:pl-12">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-8">{t('about.vision.title')}</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight mb-8">
              {t('about.vision.desc')}
            </h2>
            <p className="text-[#2c2c2c] font-medium leading-relaxed max-w-md">
              {t('about.vision.text')}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <CorePrinciples />

        {/* Historical Timeline */}
        <div className="mb-32 pt-16 border-t border-[#0a0a0a]/10">
          <div className="flex flex-col md:flex-row gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="md:w-1/3"
            >
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-8">{t('about.timeline.title')}</h3>
              <h2 className="text-4xl md:text-6xl font-serif font-light leading-tight mb-8">
                {t('about.timeline.subtitle1')} <br/><span className="italic text-[#B8905B]">{t('about.timeline.subtitle2')}</span>
              </h2>
            </motion.div>
            
            <div className="md:w-2/3 space-y-12 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#0a0a0a]/10 before:to-transparent">
              {[
                { year: t('about.timeline.1.year'), title: t('about.timeline.1.title'), desc: t('about.timeline.1.desc') },
                { year: t('about.timeline.2.year'), title: t('about.timeline.2.title'), desc: t('about.timeline.2.desc') },
                { year: t('about.timeline.3.year'), title: t('about.timeline.3.title'), desc: t('about.timeline.3.desc') },
                { year: t('about.timeline.4.year'), title: t('about.timeline.4.title'), desc: t('about.timeline.4.desc') }
              ].map((milestone, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: [0.19, 1, 0.22, 1] }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active overflow-hidden"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-[#f5f2ed] bg-[#B8905B] group-hover:scale-125 transition-all duration-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_0_rgba(184,144,91,0.4)] group-hover:shadow-[0_0_20px_0_rgba(184,144,91,0.4)] z-10"></div>
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-white p-8 border border-[#0a0a0a]/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 relative cursor-default">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#B8905B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="text-[#B8905B] font-bold text-xs uppercase tracking-[0.2em] mb-2">{milestone.year}</div>
                    <h4 className="font-serif text-2xl mb-3 group-hover:text-[#B8905B] transition-colors duration-300 relative z-10">{milestone.title}</h4>
                    <p className="text-[#666666] text-sm leading-relaxed relative z-10">{milestone.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership Snippet */}
        <div className="bg-[#111C2C] text-[#f5f2ed] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#f5f2ed]/5 mix-blend-overlay pointer-events-none noise-overlay"></div>
          
          <div className="grid md:grid-cols-2 gap-24 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
               <History size={24} className="text-[#B8905B] mb-8" />
              <h3 className="text-5xl font-serif font-light mb-8 italic">{t('about.leadership.title')}</h3>
              <p className="text-[#f5f2ed]/60 font-medium leading-relaxed mb-8 text-lg">
                {t('about.leadership.desc')}
              </p>
              <div className="w-12 h-[1px] bg-[#B8905B] mb-8"></div>
              <p className="text-[#f5f2ed]/60 font-medium leading-relaxed text-lg">
                {t('about.leadership.desc2')}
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
            >
              <Users2 size={24} className="text-[#B8905B] mb-8" />
              <h3 className="text-5xl font-serif font-light mb-12 italic">{t('about.executive.title')}</h3>
              <ul className="space-y-10">
                {[
                  { name: "Temesgen Alemu", role: t('about.executive.president'), img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200" },
                  { name: "Amina Hassan", role: t('about.executive.vp'), img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200" },
                  { name: "Zelalem Weldesenbet", role: t('about.executive.manager'), img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200" }
                ].map((leader, i) => (
                  <motion.li 
                    key={i} 
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } }
                    }}
                    className="flex items-center gap-6 group cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden border border-[#f5f2ed]/20 group-hover:border-[#B8905B] transition-colors duration-500 shrink-0 grayscale group-hover:grayscale-0 relative">
                       <div className="absolute inset-0 bg-[#B8905B]/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                       <motion.img 
                         whileHover={{ scale: 1.1 }}
                         transition={{ duration: 0.5, ease: "easeOut" }}
                         src={leader.img} 
                         alt={leader.name} 
                         className="w-full h-full object-cover" 
                       />
                    </div>
                    <div>
                      <h4 className="font-serif text-2xl mb-1 group-hover:text-[#B8905B] transition-colors duration-300">{leader.name}</h4>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#B8905B] font-bold">{leader.role}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}
