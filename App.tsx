import React, { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import Timer from './components/Timer';
import HistoryList from './components/HistoryList';
import Analytics from './components/Analytics';
import AIAssistant from './components/AIAssistant';
import { TimeEntry, AppView } from './types';

const App = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [entries, setEntries] = useState<TimeEntry[]>(() => {
    const saved = localStorage.getItem('cronos_entries');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [activeEntryId, setActiveEntryId] = useState<string | null>(() => {
    return localStorage.getItem('cronos_active_id');
  });

  useEffect(() => {
    localStorage.setItem('cronos_entries', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    if (activeEntryId) {
      localStorage.setItem('cronos_active_id', activeEntryId);
    } else {
      localStorage.removeItem('cronos_active_id');
    }
  }, [activeEntryId]);

  const activeEntry = entries.find(e => e.id === activeEntryId) || null;

  const handleStartTimer = (description: string, category: string) => {
    const newEntry: TimeEntry = {
      id: crypto.randomUUID(),
      startTime: Date.now(),
      description,
      category,
    };
    setEntries([newEntry, ...entries]);
    setActiveEntryId(newEntry.id);
  };

  const handleStopTimer = () => {
    if (!activeEntryId) return;
    
    setEntries(prev => prev.map(entry => {
      if (entry.id === activeEntryId) {
        return { ...entry, endTime: Date.now() };
      }
      return entry;
    }));
    setActiveEntryId(null);
  };

  // Add entry manually or via AI
  const handleAddManualEntry = (description: string, category: string, durationMinutes: number) => {
    const end = Date.now();
    const start = end - (durationMinutes * 60 * 1000);
    
    const newEntry: TimeEntry = {
      id: crypto.randomUUID(),
      startTime: start,
      endTime: end,
      description,
      category
    };
    
    setEntries(prev => [newEntry, ...prev]);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <div className="space-y-6 max-w-4xl mx-auto">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Panel de Control</h1>
                <p className="text-slate-500">Gestiona tu tiempo y productividad hoy.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Timer 
                        activeEntry={activeEntry}
                        onStart={handleStartTimer}
                        onStop={handleStopTimer}
                        onManualAdd={() => {}} // Implemented via AI for now
                        onAIParsed={() => {}}
                    />
                    <HistoryList entries={entries.slice(0, 5)} />
                </div>
                <div className="lg:col-span-1">
                    <AIAssistant onAddEntry={handleAddManualEntry} entries={entries} />
                </div>
            </div>
          </div>
        );
      case AppView.HISTORY:
        return (
            <div className="max-w-4xl mx-auto">
                 <header className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">Historial Completo</h1>
                    <p className="text-slate-500">Todos tus registros de actividad.</p>
                </header>
                <HistoryList entries={entries} />
            </div>
        );
      case AppView.ANALYTICS:
        return (
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">Análisis de Productividad</h1>
                    <p className="text-slate-500">Visualiza en qué inviertes tu tiempo.</p>
                </header>
                <Analytics entries={entries} />
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50">
      <NavBar currentView={currentView} onChangeView={setCurrentView} />
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;