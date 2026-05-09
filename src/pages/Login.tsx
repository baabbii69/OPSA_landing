import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="bg-[#111C2C] min-h-screen text-[#f5f2ed] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#f5f2ed]/5 mix-blend-overlay pointer-events-none noise-overlay"></div>
      
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[50vw] aspect-square rounded-full border border-white/5 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] aspect-square rounded-full border border-white/5 pointer-events-none"></div>
      
      <div className="w-full max-w-[1200px] grid lg:grid-cols-2 gap-16 relative z-10 min-h-[70vh]">
        
        {/* Gateway Info */}
        <div className="flex flex-col justify-between pt-8 pb-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-4 text-[#f5f2ed]/50 hover:text-[#B8905B] transition-colors mb-16 group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Return to Public Site</span>
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B8905B] mb-6">Secured Access</h3>
              <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-8 font-light">
                MMIS <br/>
                <span className="italic">Gateway.</span>
              </h1>
              <p className="text-[#f5f2ed]/60 text-lg font-medium leading-relaxed max-w-sm">
                Authorized personnel only. Centralized management system for OPSA constituent institutions.
              </p>
            </motion.div>
          </div>
          
          <div className="hidden lg:block">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#f5f2ed]/30 font-bold">
              Operational Status: <span className="text-emerald-500">Nominal</span>
            </p>
          </div>
        </div>
        
        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
          className="bg-[#f5f2ed] text-[#0a0a0a] p-12 lg:p-16 flex flex-col justify-center shadow-2xl relative"
        >
          {/* Subtle noise for the light form card */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')]"></div>

          <h2 className="font-serif text-3xl mb-12 font-light">Authenticate Identity</h2>
          
          <form className="space-y-10 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <input 
                type="text" 
                id="credentials"
                className="w-full bg-transparent border-b border-[#0a0a0a]/20 pb-3 font-medium text-[#0a0a0a] focus:outline-none focus:border-[#B8905B] transition-colors peer placeholder-transparent"
                placeholder="ID"
              />
              <label htmlFor="credentials" className="absolute left-0 top-0 text-[11px] uppercase tracking-[0.1em] text-[#0a0a0a]/50 font-bold -translate-y-5 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-focus:-translate-y-5 peer-focus:text-[11px] peer-focus:text-[#B8905B]">Institution ID / Admin Email</label>
            </div>
            
            <div className="relative pt-4">
              <input 
                type="password" 
                id="security_key"
                className="w-full bg-transparent border-b border-[#0a0a0a]/20 pb-3 font-medium text-[#0a0a0a] focus:outline-none focus:border-[#B8905B] transition-colors peer placeholder-transparent"
                placeholder="Key"
              />
              <label htmlFor="security_key" className="absolute left-0 top-4 text-[11px] uppercase tracking-[0.1em] text-[#0a0a0a]/50 font-bold -translate-y-5 transition-all peer-placeholder-shown:translate-y-4 peer-placeholder-shown:text-sm peer-focus:-translate-y-5 peer-focus:text-[11px] peer-focus:text-[#B8905B]">Security Clearance Key</label>
            </div>
            
            <div className="flex items-center justify-between pt-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-4 h-4 border border-[#0a0a0a]/30 peer-checked:bg-[#B8905B] peer-checked:border-[#B8905B] transition-colors flex items-center justify-center">
                  <Check size={12} className="text-[#f5f2ed] opacity-0 peer-checked:opacity-100" />
                </div>
                <span className="text-xs uppercase tracking-[0.1em] font-bold text-[#666666] group-hover:text-[#0a0a0a] transition-colors">Maintain Session</span>
              </label>
              
              <Link to="#" className="text-xs uppercase tracking-[0.1em] font-bold text-[#666666] hover:text-[#B8905B] transition-colors">
                Recover Access
              </Link>
            </div>
            
            <button className="group flex items-center justify-between text-[#0a0a0a] border-t border-[#0a0a0a]/10 pt-8 mt-8 uppercase tracking-[0.15em] text-xs font-bold w-full hover:text-[#B8905B] transition-colors">
              <span>Initialize Gateway</span>
              <div className="w-10 h-10 rounded-full border border-[#0a0a0a] flex items-center justify-center group-hover:border-[#B8905B]  transition-all duration-500">
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </form>
          
          <div className="mt-16 pt-8 border-t border-[#0a0a0a]/10 relative z-10">
            <p className="text-xs text-[#666666] font-medium leading-relaxed">
              Upon successful authentication, you acknowledge that all activities are monitored and logged per OPSA Security Directorate guidelines.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
  
  function Check({ size, className }: { size: number, className?: string }) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    )
  }
}
