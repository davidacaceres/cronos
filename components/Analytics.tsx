import React from 'react';
import { TimeEntry } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AnalyticsProps {
  entries: TimeEntry[];
}

const Analytics: React.FC<AnalyticsProps> = ({ entries }) => {
  // Aggregate data by category
  const categoryData = entries.reduce((acc, entry) => {
    if (!entry.endTime) return acc;
    const durationHours = (entry.endTime - entry.startTime) / 3600000;
    acc[entry.category] = (acc[entry.category] || 0) + durationHours;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.keys(categoryData).map(key => ({
    name: key,
    hours: parseFloat(categoryData[key].toFixed(2))
  }));

  const COLORS = ['#6366f1', '#ec4899', '#8b5cf6', '#14b8a6', '#f59e0b'];

  const totalHours = chartData.reduce((acc, curr) => acc + curr.hours, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Summary Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg">
          <h3 className="text-indigo-100 font-medium mb-1">Total Horas Trabajadas</h3>
          <p className="text-4xl font-bold mb-8">{totalHours.toFixed(1)}h</p>
          
          <div className="space-y-3">
              <p className="text-sm font-medium text-indigo-100 border-b border-white/10 pb-2 mb-2">Desglose rápido</p>
              {chartData.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                      <span>{item.name}</span>
                      <span className="font-mono bg-white/10 px-2 py-0.5 rounded">{item.hours}h</span>
                  </div>
              ))}
          </div>
      </div>

      {/* Chart Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-6">Distribución por Categoría</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;