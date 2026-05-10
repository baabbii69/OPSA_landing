import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage, Language } from '../../contexts/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.membership'), path: '/membership' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isDarkHero = location.pathname === '/' && (!scrolled);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'Eng' },
    { code: 'am', label: 'አማ' },
    { code: 'om', label: 'Oro' }
  ];

  return (
    <>
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
      scrolled 
        ? 'bg-[#f5f2ed]/90 backdrop-blur-xl border-[#0a0a0a]/5 py-4' 
        : 'bg-transparent border-transparent py-8'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 xl:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group cursor-pointer z-50">
            <div className={`w-12 h-12 rounded-full overflow-hidden relative shadow-sm border ${isDarkHero ? 'border-white/20' : 'border-[#0a0a0a]/5'}`}>
              <div className="absolute inset-0 bg-[#0a0a0a]/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] z-10"></div>
              <img 
                src="/logo.jpg" 
                alt="OPSA Logo" 
                className="w-full h-full object-cover relative z-0"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-medium text-xl leading-none tracking-tight transition-colors ${isDarkHero ? 'text-[#f5f2ed]' : 'text-[#0a0a0a]'}`}>
                OPSA
              </span>
              <span className={`font-sans text-[9px] uppercase tracking-[0.2em] font-semibold mt-1 transition-colors ${isDarkHero ? 'text-[#f5f2ed]/60' : 'text-[#666666]'}`}>
                Est. 2012
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group relative py-2"
                >
                  <span className={`text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors duration-500 ${
                    location.pathname === link.path 
                      ? (isDarkHero ? 'text-[#f5f2ed]' : 'text-[#B8905B]') 
                      : (isDarkHero ? 'text-[#f5f2ed]/70 group-hover:text-[#f5f2ed]' : 'text-[#666666] group-hover:text-[#0a0a0a]')
                  }`}>
                    {link.name}
                  </span>
                  <span className={`absolute -bottom-1 left-0 w-full h-[1px] transform origin-left transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  } ${isDarkHero ? 'bg-[#f5f2ed]' : 'bg-[#B8905B]'}`}></span>
                </Link>
              ))}
            </div>
            
            <div className={`w-[1px] h-4 ${isDarkHero ? 'bg-white/20' : 'bg-[#0a0a0a]/20'}`}></div>

            {/* Language Switcher */}
            <div className="relative" onMouseLeave={() => setShowLangMenu(false)}>
              <div className="pb-4 -mb-4">
                <button 
                  onMouseEnter={() => setShowLangMenu(true)}
                  className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors duration-500 ${isDarkHero ? 'text-[#f5f2ed]' : 'text-[#0a0a0a]'}`}
                >
                  <Globe size={14} />
                  {languages.find(l => l.code === language)?.label}
                </button>
              </div>
              
              <AnimatePresence>
                {showLangMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 pt-4"
                  >
                    <div className="py-2 min-w-[120px] bg-white border border-[#0a0a0a]/10 shadow-xl">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setShowLangMenu(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[#f5f2ed] hover:text-[#B8905B] ${
                            language === lang.code ? 'text-[#B8905B]' : 'text-[#0a0a0a]'
                          }`}
                        >
                          {t(`lang.${lang.code}`)}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className={`w-[1px] h-4 ${isDarkHero ? 'bg-white/20' : 'bg-[#0a0a0a]/20'}`}></div>
            
            <Link
              to="/login"
              className="group flex items-center gap-3"
            >
              <span className={`text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors duration-500 ${isDarkHero ? 'text-[#f5f2ed]' : 'text-[#0a0a0a]'}`}>
                {t('nav.login')}
              </span>
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${
                isDarkHero 
                  ? 'border-white/20 text-[#f5f2ed] group-hover:bg-[#f5f2ed] group-hover:text-[#0a0a0a]' 
                  : 'border-[#0a0a0a]/20 text-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-[#f5f2ed]'
              }`}>
                <ArrowRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`w-12 h-12 border rounded-full flex items-center justify-center bg-transparent transition-colors duration-500 ${
                isOpen 
                  ? 'border-[#0a0a0a] text-[#0a0a0a]' 
                  : (isDarkHero ? 'border-white/20 text-[#f5f2ed]' : 'border-[#0a0a0a]/20 text-[#0a0a0a]')
              }`}
            >
              {isOpen ? <X size={20} className="font-light" /> : <Menu size={20} className="font-light" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 bg-[#f5f2ed] z-[60] flex flex-col justify-center px-6 overflow-y-auto"
          >
            <div className="absolute top-8 right-6 z-[70]">
              <button
                onClick={() => setIsOpen(false)}
                className="w-12 h-12 border border-[#0a0a0a] rounded-full flex items-center justify-center text-[#0a0a0a] bg-transparent transition-colors duration-500"
              >
                <X size={20} className="font-light" />
              </button>
            </div>
            
            <div className="flex flex-col gap-8">
              {/* Mobile Language Switcher */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                className="flex gap-4 mb-4"
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`text-xs font-bold uppercase tracking-widest pb-1 border-b-2 transition-colors ${
                      language === lang.code ? 'border-[#B8905B] text-[#0a0a0a]' : 'border-transparent text-[#666666]'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </motion.div>

              {links.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1), duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                  key={link.path}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-5xl font-light text-[#0a0a0a] tracking-tight hover:italic transition-all duration-300 block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 pt-8 border-t border-[#0a0a0a]/10"
              >
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 text-[#0a0a0a] uppercase tracking-[0.15em] text-xs font-bold"
                >
                  <div className="w-10 h-10 rounded-full border border-[#0a0a0a] flex items-center justify-center">
                    <ArrowRight size={16} />
                  </div>
                  {t('nav.login')}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
