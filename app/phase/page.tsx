'use client';

import { PHASE } from '@/data/ipl_data';
import SectionChart from '@/components/SectionChart';
import InsightBox from '@/components/InsightBox';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PhaseAnalysis() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Phase Analysis</h1>
        <p className="text-slate-400 text-lg">Where are matches truly won and lost?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <SectionChart title="Average Runs per Phase" description="Comparing match winners vs losers across the three phases.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PHASE.runsComparison} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="phase" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="winner" name="Winners" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="loser" name="Losers" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Average Wickets per Phase" description="Notice how taking wickets in the middle overs affects the game.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PHASE.wicketsComparison} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="phase" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="winner" name="Winners" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="loser" name="Losers" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <div className="mb-8">
        <SectionChart title="Powerplay Score Trend" description="The explosion of Powerplay scoring in modern IPL seasons.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={PHASE.ppScoreTrend} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={['auto', 'auto']} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="avg" name="Avg Powerplay Runs" stroke="#f97316" strokeWidth={3} dot={{ fill: '#f97316' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <InsightBox text="Middle overs are the most decisive phase." />
    </div>
  );
}
