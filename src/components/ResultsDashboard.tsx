import { motion } from "motion/react";
import { DecisionResult } from "../types";
import { 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  AlertTriangle, 
} from "lucide-react";
import { cn } from "../lib/utils";

interface ResultsDashboardProps {
  result: DecisionResult;
}

export default function ResultsDashboard({ result }: ResultsDashboardProps) {
  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] overflow-y-auto">
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8 max-w-[1400px] mx-auto w-full">
        
        {/* Left Column: Context & SWOT */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <motion.section 
            variants={item}
            initial="hidden"
            animate="show"
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
          >
            <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">The Decision</h2>
            <p className="text-xl font-bold leading-tight text-brand-text">{result.title}</p>
          </motion.section>

          <motion.section 
            variants={item}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.1 }}
            className="flex-1 bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
          >
            <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">SWOT Analysis</h2>
            <div className="grid grid-cols-2 grid-rows-2 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-white p-4">
                <span className="text-[10px] font-bold text-emerald-600 block mb-2 uppercase flex items-center gap-1">
                  <CheckCircle2 size={10} /> Strengths
                </span>
                <ul className="space-y-1.5">
                  {result.swot.strengths.slice(0, 3).map((s, i) => (
                    <li key={i} className="text-[11px] leading-relaxed text-gray-600 tracking-tight">• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-4">
                <span className="text-[10px] font-bold text-rose-600 block mb-2 uppercase flex items-center gap-1">
                  <XCircle size={10} /> Weaknesses
                </span>
                <ul className="space-y-1.5">
                  {result.swot.weaknesses.slice(0, 3).map((w, i) => (
                    <li key={i} className="text-[11px] leading-relaxed text-gray-600 tracking-tight">• {w}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-4">
                <span className="text-[10px] font-bold text-blue-600 block mb-2 uppercase flex items-center gap-1">
                  <TrendingUp size={10} /> Opportunities
                </span>
                <ul className="space-y-1.5">
                  {result.swot.opportunities.slice(0, 3).map((o, i) => (
                    <li key={i} className="text-[11px] leading-relaxed text-gray-600 tracking-tight">• {o}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-4">
                <span className="text-[10px] font-bold text-amber-600 block mb-2 uppercase flex items-center gap-1">
                  <AlertTriangle size={10} /> Threats
                </span>
                <ul className="space-y-1.5">
                  {result.swot.threats.slice(0, 3).map((t, i) => (
                    <li key={i} className="text-[11px] leading-relaxed text-gray-600 tracking-tight">• {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Middle Column: Pros & Cons */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <motion.section 
            variants={item}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="flex-1 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col"
          >
            <div className="flex border-b border-gray-100">
              <div className="flex-1 p-4 bg-emerald-50/30 border-r border-gray-100">
                <h3 className="text-[10px] font-black text-emerald-700 tracking-wide uppercase">Core Advantages</h3>
              </div>
              <div className="flex-1 p-4 bg-rose-50/30">
                <h3 className="text-[10px] font-black text-rose-700 tracking-wide uppercase">Critical Drawbacks</h3>
              </div>
            </div>
            <div className="flex-1 flex text-sm overflow-y-auto">
              <div className="flex-1 p-6 border-r border-gray-100 space-y-4">
                {result.prosCons.map((pc, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter">{pc.aspect}</p>
                    <div className="flex gap-2 text-gray-700 leading-tight">
                      <span className="text-emerald-500 font-bold">•</span>
                      <p>{pc.pro}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex-1 p-6 space-y-4">
                {result.prosCons.map((pc, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter">{pc.aspect}</p>
                    <div className="flex gap-2 text-gray-600 italic leading-tight">
                      <span className="text-rose-500 font-bold">•</span>
                      <p>{pc.con}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100">
              <div className="flex justify-between items-center px-2">
                <span className="text-[10px] font-black text-gray-400 uppercase">Analysis Confidence</span>
                <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden flex">
                  <div className="w-[85%] bg-emerald-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Right Column: Creative Perspectives */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <motion.section 
            variants={item}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.3 }}
            className="flex-1 bg-black text-white rounded-xl p-6 shadow-lg relative overflow-hidden flex flex-col"
          >
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full"></div>
            <h2 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Creative Pivots</h2>
            
            <div className="flex-1 space-y-8 overflow-y-auto pr-2 custom-scrollbar">
              {result.alternatives.map((alt, i) => (
                <div key={i} className="group">
                  <h4 className="text-[9px] font-black text-gray-500 mb-2 uppercase tracking-widest group-hover:text-emerald-400 transition-colors">Strategy {i + 1}</h4>
                  <p className="text-[13px] leading-relaxed text-gray-300 font-medium">{alt}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Fixed Sticky Footer Verdict */}
      <footer className="h-24 bg-white border-t border-gray-200 px-8 flex items-center gap-8 md:gap-12 shrink-0 z-50">
        <div className="flex flex-col shrink-0">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Confidence Score</span>
          <span className="text-2xl font-black">92.4%</span>
        </div>
        <div className="flex-1 flex items-center bg-gray-50 rounded-xl px-6 py-3 border border-dashed border-gray-300 min-w-0">
          <span className="text-[10px] font-black text-emerald-600 mr-4 shrink-0 uppercase tracking-widest">AI Verdict:</span>
          <p className="text-xs text-gray-600 leading-snug font-medium md:line-clamp-none">
            {result.verdict}
          </p>
        </div>
        <div className="hidden lg:flex gap-3">
          <button className="px-6 py-2.5 border border-black text-[10px] font-black rounded uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-pointer">
            Export Report
          </button>
        </div>
      </footer>
    </div>
  );
}
