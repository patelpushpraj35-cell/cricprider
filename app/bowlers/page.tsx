'use client';

import { useState } from 'react';
import { BOWLERS } from '@/data/ipl_data';
import SectionChart from '@/components/SectionChart';
import InsightBox from '@/components/InsightBox';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PIE_COLORS = ['#3b82f6', '#f97316'];

export default function BowlersAnalysis() {
  const [view, setView] = useState<'wickets' | 'economy' | 'death'>('wickets');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Bowler Analysis</h1>
        <p className="text-slate-400 text-lg">The game changers with the ball.</p>
      </div>

      <div className="flex space-x-4 mb-6">
        {['wickets', 'economy', 'death'].map((tab) => (
          <button
            key={tab}
            onClick={() => setView(tab as any)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              view === tab 
                ? 'bg-orange-500 text-white' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {tab === 'wickets' ? 'By Wickets' : tab === 'economy' ? 'By Economy' : 'Death Overs'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <SectionChart title={`Top Bowlers - ${view === 'wickets' ? 'By Wickets' : view === 'economy' ? 'By Economy' : 'Death Overs'}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                layout="vertical"
                data={
                  (view === 'wickets' ? BOWLERS.byWickets 
                  : view === 'economy' ? BOWLERS.byEconomy 
                  : BOWLERS.deathOvers) as any
                } 
                margin={{ top: 20, right: 30, left: 60, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={120} interval={0} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
                <Legend />
                <Bar 
                  dataKey={view === 'wickets' ? 'wickets' : view === 'economy' ? 'economy' : 'deathWickets'} 
                  name={view === 'wickets' ? 'Wickets' : view === 'economy' ? 'Economy Rate' : 'Death Wickets'} 
                  fill="#f97316" 
                  radius={[0, 4, 4, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </SectionChart>
        </div>

        <div className="lg:col-span-1">
          <SectionChart title="Spin vs Pace Economy" description="Spinners are noticeably cheaper.">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BOWLERS.spinVsPace}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="economy"
                  nameKey="type"
                >
                  {BOWLERS.spinVsPace.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </SectionChart>
        </div>
      </div>

      <InsightBox text="Spinners are 1 run/over cheaper than pacers (7.43 vs 8.43)." />
    </div>
  );
}
