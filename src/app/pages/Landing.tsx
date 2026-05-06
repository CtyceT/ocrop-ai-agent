import { motion } from "motion/react";
import { Link } from "react-router";
import { Bot, ArrowRight, Network } from "lucide-react";

export function Landing() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=1600&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 mb-8 backdrop-blur-md">
          <Network className="w-4 h-4" />
          <span className="text-sm font-bold tracking-widest uppercase">精誠 Hybrid RAG 技術驅動</span>
        </div>

        <Bot className="w-24 h-24 text-emerald-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(52,211,113,0.5)]" />
        
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
          OCrop <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">AI 智慧助理</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
          次世代農業決策大腦。<br />
          完美彌合 IoT 感測數據、市場經濟趨勢與極端氣候風險。
        </p>

        <Link 
          to="/dashboard" 
          className="group relative inline-flex items-center justify-center gap-3 bg-emerald-500 text-slate-900 px-8 py-4 rounded-2xl font-black text-lg hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(52,211,113,0.3)] hover:shadow-[0_0_40px_rgba(52,211,113,0.5)] hover:-translate-y-1"
        >
          進入智慧戰情室
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
}