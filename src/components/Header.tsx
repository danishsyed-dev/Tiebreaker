import { motion } from "motion/react";

interface HeaderProps {
  onNewAnalysis?: () => void;
}

export default function Header({ onNewAnalysis }: HeaderProps) {
  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-8 sticky top-0 z-[100]">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3"
      >
        <div className="w-8 h-8 bg-black flex items-center justify-center rounded-sm relative shrink-0">
          <div className="w-4 h-[2px] bg-white rotate-45 translate-y-[0px] absolute"></div>
          <div className="w-4 h-[2px] bg-white -rotate-45 translate-y-[0px] absolute"></div>
        </div>
        <span className="font-black tracking-tighter text-xl">THE TIEBREAKER</span>
      </motion.div>
      
      <div className="flex items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
        <span className="px-3 py-1 bg-gray-100 rounded-full hidden sm:block">AI Core Online</span>
        <span className="text-gray-300 hidden sm:block">|</span>
        <button 
          onClick={onNewAnalysis}
          className="text-black hover:underline cursor-pointer"
        >
          New Analysis
        </button>
      </div>
    </header>
  );
}
