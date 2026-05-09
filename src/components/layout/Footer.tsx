import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#f5f2ed] pt-24 pb-12 border-t border-[#f5f2ed]/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#f5f2ed]/5 mix-blend-overlay pointer-events-none noise-overlay"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-block group mb-8">
                <span className="font-serif text-5xl font-light tracking-tight group-hover:italic transition-all duration-300">
                  OPSA
                </span>
              </Link>
              <p className="text-[#f5f2ed]/50 text-sm font-medium max-w-sm mb-12">
                Oromia Private School Association. Establishing the definitive benchmark for educational excellence since 2012.
              </p>
            </div>
            
            <div className="text-[#f5f2ed]/40 text-xs font-sans uppercase tracking-[0.15em] font-bold">
              Headquarters <br/>
              Finfinne, Oromia
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#f5f2ed]/40 mb-8 border-b border-[#f5f2ed]/10 pb-4">
              Navigation
            </h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Membership', 'Contact', 'Login'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="group flex items-center justify-between text-sm font-medium text-[#f5f2ed]/70 hover:text-[#B8905B] transition-colors duration-300"
                  >
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#f5f2ed]/40 mb-8 border-b border-[#f5f2ed]/10 pb-4">
              Connect
            </h4>
            <ul className="space-y-4">
              {['Facebook', 'LinkedIn', 'Instagram', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Contact Us' ? '/contact' : '#'} className="group flex items-center justify-between text-sm font-medium text-[#f5f2ed]/70 hover:text-[#B8905B] transition-colors duration-300">
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#f5f2ed]/10 mt-16 text-[#f5f2ed]/40 text-[10px] uppercase tracking-[0.1em] font-bold">
          <p>&copy; {new Date().getFullYear()} OPSA. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link to="#" className="hover:text-[#f5f2ed] transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#f5f2ed] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
