import React, { useState, useEffect } from 'react';
import { TimeEntry } from '../types';
import { Play, Square, Pause, Plus, Wand2 } from 'lucide-react';

interface TimerProps {
  activeEntry: TimeEntry | null;
  onStart: (description: string, category: string) => void;
  onStop: () => void;
  onManualAdd: () => void;
  onAIParsed: (description: string, category: string, duration: number) => void;
}

const Timer: React.FC<TimerProps> = ({ activeEntry, onStart, onStop, onManualAdd }) => {
  const [elapsed, setElapsed] = useState(0);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');

  useEffect(() => {
    let interval: number;
    if (activeEntry) {
      setDescription(activeEntry.description);
      setCategory(activeEntry.category);
      interval = window.setInterval(() => {
        setElapsed(Date.now() - activeEntry.startTime);
      }, 1000);
    } else {
      setElapsed(0);
      setDescription('');
    }
    return () => clearInterval(interval);
  }, [activeEntry]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (!description.trim()) return;
    onStart(description, category);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
      <div className="flex flex-col lg:flex-row items-center gap-6 justify-between">
        
        {/* Inputs */}
        <div className="w-full lg:flex-1 flex flex-col md:flex-row gap-3">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={!!activeEntry}
              placeholder="¿En qué estás trabajando?"
              className="flex-1 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-3 disabled:opacity-60"
            />
             <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              disabled={!!activeEntry}
              className="bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-3 min-w-[140px]"
            >
              <option value="General">General</option>
              <option value="Desarrollo">Desarrollo</option>
              <option value="Diseño">Diseño</option>
              <option value="Reunión">Reunión</option>
              <option value="Gestión">Gestión</option>
            </select>
        </div>

        {/* Timer Display & Controls */}
        <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
          <div className="font-mono text-3xl font-bold text-slate-800 tracking-wider">
            {formatTime(elapsed)}
          </div>
          
          <div className="flex items-center gap-2">
            {!activeEntry ? (
              <button
                onClick={handleStart}
                disabled={!description.trim()}
                className="flex items-center justify-center w-12 h-12 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-full transition-colors shadow-lg shadow-indigo-200"
              >
                <Play className="w-5 h-5 ml-1" fill="currentColor" />
              </button>
            ) : (
              <button
                onClick={onStop}
                className="flex items-center justify-center w-12 h-12 bg-rose-500 hover:bg-rose-600 text-white rounded-full transition-colors shadow-lg shadow-rose-200"
              >
                <Square className="w-5 h-5" fill="currentColor" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timer;