import React from 'react';
import { TimeEntry } from '../types';
import { Calendar, Clock, Tag } from 'lucide-react';

interface HistoryListProps {
  entries: TimeEntry[];
}

const HistoryList: React.FC<HistoryListProps> = ({ entries }) => {
  // Sort entries by start time descending
  const sortedEntries = [...entries].sort((a, b) => b.startTime - a.startTime);

  const formatDuration = (start: number, end?: number) => {
    if (!end) return 'En curso...';
    const diff = end - start;
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hrs}h ${mins}m`;
  };

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(ts));
  };

  if (entries.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400 bg-white rounded-2xl border border-slate-200 border-dashed">
              <Calendar className="w-12 h-12 mb-4 opacity-50" />
              <p>No hay registros aún.</p>
          </div>
      )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800">Registros Recientes</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50/50">
            <tr>
              <th className="px-6 py-3 font-medium">Descripción</th>
              <th className="px-6 py-3 font-medium">Categoría</th>
              <th className="px-6 py-3 font-medium">Fecha / Hora</th>
              <th className="px-6 py-3 font-medium text-right">Duración</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedEntries.map((entry) => (
              <tr key={entry.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">
                  {entry.description}
                  {/* Visual indicator for running task */}
                  {!entry.endTime && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 animate-pulse">
                          Activo
                      </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                    <Tag className="w-3 h-3" />
                    {entry.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">
                  <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      {formatDate(entry.startTime)}
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono text-slate-600">
                  {formatDuration(entry.startTime, entry.endTime)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryList;