'use client';

import { useState } from 'react';
import { BATTERS } from '@/data/ipl_data';
import StatCard from '@/components/StatCard';
import SectionChart from '@/components/SectionChart';
import InsightBox from '@/components/InsightBox';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function BattersAnalysis() {
  const [view, setView] = useState<'runs' | 'sr' | 'composite'>('runs');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Batter Analysis</h1>
        <p className="text-slate-400 text-lg">Who dominates the crease?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Top Scorer" value="V Kohli 9050" subtitle="Most runs all-time" />
        <StatCard title="Highest SR" value="TH David 176.5" subtitle="Best all-time Strike Rate" />
        <StatCard title="Best Composite" value="H Klaasen 71.4" subtitle="Avg & SR blend" />
      </div>

      <div className="flex space-x-4 mb-6">
        {['runs', 'sr', 'composite'].map((tab) => (
          <button
            key={tab}
            onClick={() => setView(tab as any)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              view === tab 
                ? 'bg-orange-500 text-white' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {tab === 'runs' ? 'By Runs' : tab === 'sr' ? 'By Strike Rate' : 'Composite'}
          </button>
        ))}
      </div>

      <div className="mb-8">
        <SectionChart title={`Top Batters - ${view === 'runs' ? 'By Runs' : view === 'sr' ? 'By Strike Rate' : 'Composite Score'}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              layout="vertical"
              data={
                (view === 'runs' ? BATTERS.byRuns 
                : view === 'sr' ? BATTERS.byStrikeRate 
                : BATTERS.byComposite) as any
              } 
              margin={{ top: 20, right: 30, left: 60, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" width={120} interval={0} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar 
                dataKey={view === 'runs' ? 'runs' : view === 'sr' ? 'sr' : 'composite'} 
                name={view === 'runs' ? 'Runs' : view === 'sr' ? 'Strike Rate' : 'Composite Score'} 
                fill="#3b82f6" 
                radius={[0, 4, 4, 0]} 
              />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <div className="mb-8">
        <SectionChart title="Virat Kohli's Peak (Runs by Season)" description="The legendary 2016 season stands out with 973 runs.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={BATTERS.kohliBySeasonRuns.map((r, i) => ({ season: i+1, runs: r }))} 
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="runs" name="Runs" stroke="#f97316" strokeWidth={3} dot={{ fill: '#f97316' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <InsightBox text="While traditional accumulators rule the all-time runs list, modern power hitters dominate the Strike Rate and Composite rankings." />
    </div>
  );
}
