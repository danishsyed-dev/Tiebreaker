import { useState } from "react";
import Header from "./components/Header";
import DecisionForm from "./components/DecisionForm";
import ResultsDashboard from "./components/ResultsDashboard";
import { analyzeDecision } from "./services/geminiService";
import { DecisionResult } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DecisionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (decision: string, context: string, instructions: string) => {
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeDecision(decision, context, instructions);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please refine your inputs and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-black selection:text-white flex flex-col">
      <Header onNewAnalysis={handleReset} />

      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center p-6 md:p-12"
            >
              <div className="max-w-xl w-full space-y-12 mb-12">
                <div className="space-y-4 text-center">
                  <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.4em]">
                    Clarity Engine v2.0
                  </h3>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-gray-900 leading-[0.9]">
                    Decide <br />
                    Without <span className="text-gray-300">Doubt.</span>
                  </h2>
                </div>
                
                <DecisionForm onAnalyze={handleAnalyze} isLoading={loading} />

                {error && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 bg-white border border-red-200 text-red-600 rounded-lg flex items-start gap-3 shadow-sm"
                  >
                    <AlertCircle className="shrink-0 mt-0.5" size={16} />
                    <p className="text-xs font-bold uppercase tracking-tight">{error}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1"
            >
              <ResultsDashboard result={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {!result && (
        <footer className="py-8 px-8 border-t border-gray-200 bg-white">
          <div className="max-w-[1400px] mx-auto flex justify-between items-center">
            <div className="flex gap-8">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">© 2026 Tiebreaker</span>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">Terms</span>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">System Stable</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

