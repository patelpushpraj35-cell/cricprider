'use client';

import { TOSS } from '@/data/ipl_data';
import StatCard from '@/components/StatCard';
import SectionChart from '@/components/SectionChart';
import InsightBox from '@/components/InsightBox';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function TossAnalysis() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Toss Impact</h1>
        <p className="text-slate-400 text-lg">Does winning the toss actually win you the match?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Overall Toss Win %" value={`${TOSS.overall.pct}%`} subtitle="Match win rate when winning toss" />
        <StatCard title="Field First Win %" value={`${TOSS.byDecision[0].pct}%`} subtitle="Match win rate when fielding first" />
        <StatCard title="Bat First Win %" value={`${TOSS.byDecision[1].pct}%`} subtitle="Match win rate when batting first" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <SectionChart title="Win Rate by Decision" description="Captains who choose to field have a distinct advantage.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TOSS.byDecision} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="decision" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="pct" name="Win Percentage" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Toss Win % by Season" description="Notice how it hovers around 50%, rarely providing a massive edge overall.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={TOSS.bySeason} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[30, 70]} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <ReferenceLine y={50} stroke="#94a3b8" strokeDasharray="3 3" label={{ position: 'top', value: '50% Mark', fill: '#94a3b8' }} />
              <Line type="monotone" dataKey="pct" name="Toss Win Rate (%)" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <InsightBox text="Winning the toss is a coin flip. The real edge is in the decision — field first." />
    </div>
  );
}
