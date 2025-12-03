import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Info } from 'lucide-react';
import { parseNaturalLanguageEntry, generateDailySummary } from '../services/geminiService';
import { TimeEntry } from '../types';

interface AIAssistantProps {
  onAddEntry: (description: string, category: string, durationMinutes: number) => void;
  entries: TimeEntry[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onAddEntry, entries }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    try {
      // Analyze input with Gemini
      const result = await parseNaturalLanguageEntry(input);
      
      if (result.description && result.durationMinutes > 0) {
        onAddEntry(result.description, result.category || 'General', result.durationMinutes);
        setInput('');
        setSummary(null); // Clear previous summary
      }
    } catch (error) {
      console.error(error);
      alert("No entendí esa orden. Intenta: 'Trabajé 1 hora en diseño'.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    const text = await generateDailySummary(entries);
    setSummary(text);
    setIsLoading(false);
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      <div className="flex items-center gap-2 mb-4 relative z-10">
        <Sparkles className="w-5 h-5 text-yellow-400" />
        <h3 className="font-semibold text-lg">Asistente Inteligente</h3>
      </div>

      <div className="space-y-4 relative z-10">
        <p className="text-slate-300 text-sm">
          Registra tiempo hablando naturalmente. Ej: <span className="italic text-slate-400">"Reunión de marketing por 45 minutos"</span>
        </p>

        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe aquí..."
            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-500 transition-all"
            disabled={isLoading}
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors disabled:opacity-50 disabled:bg-slate-700"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>

        <div className="pt-2 border-t border-slate-700/50 flex flex-col gap-3">
             <button 
                onClick={handleGenerateSummary}
                disabled={isLoading || entries.length === 0}
                className="text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1.5 self-start transition-colors"
             >
                 <Info className="w-3.5 h-3.5" />
                 Generar resumen del día
             </button>
             
             {summary && (
                 <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 text-sm text-slate-200 animate-in fade-in slide-in-from-bottom-2">
                     {summary}
                 </div>
             )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;