import { useState } from "react";
import { motion } from "motion/react";
import { Loader2, ArrowRight } from "lucide-react";

interface DecisionFormProps {
  onAnalyze: (decision: string, context: string, instructions: string) => void;
  isLoading: boolean;
}

export default function DecisionForm({ onAnalyze, isLoading }: DecisionFormProps) {
  const [decision, setDecision] = useState("");
  const [context, setContext] = useState("");
  const [instructions, setInstructions] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (decision.trim()) {
      onAnalyze(decision, context, instructions);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-200 rounded-xl shadow-sm p-8"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-4">
          <label htmlFor="decision" className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
            The Decision
          </label>
          <textarea
            id="decision"
            required
            rows={2}
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            placeholder="e.g. Should I accept the offer at 'Vertex AI'?"
            className="w-full text-2xl font-bold p-0 bg-transparent border-none focus:ring-0 outline-none placeholder:text-gray-200 resize-none leading-tight"
          />
        </div>

        <div className="h-px bg-gray-100 w-full" />

        <div className="space-y-4">
          <label htmlFor="context" className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
            Contextual Variables
          </label>
          <textarea
            id="context"
            rows={3}
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Include salary, commute, team culture, or any specific constraints..."
            className="w-full py-4 px-5 bg-gray-50 rounded-lg border border-gray-200 focus:border-gray-400 outline-none transition-colors resize-none text-sm font-medium text-gray-600 leading-relaxed"
          />
        </div>

        <div className="space-y-4">
          <label htmlFor="instructions" className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
            AI Guidance / Evaluation Criteria
          </label>
          <textarea
            id="instructions"
            rows={2}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="e.g. Prioritize work-life balance, be critical of the financial upside, use a direct tone..."
            className="w-full py-4 px-5 bg-gray-100/50 rounded-lg border border-gray-200 focus:border-gray-400 outline-none transition-colors resize-none text-sm font-medium text-gray-500 leading-relaxed italic"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !decision.trim()}
          className="w-full py-4 bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] rounded hover:bg-gray-800 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={14} />
              <span>Analyzing Variables...</span>
            </>
          ) : (
            <>
              <span>Initiate Analysis</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
