'use client';

import { TEAMS } from '@/data/ipl_data';
import StatCard from '@/components/StatCard';
import SectionChart from '@/components/SectionChart';
import InsightBox from '@/components/InsightBox';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function TeamsAnalysis() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Team Analysis</h1>
        <p className="text-slate-400 text-lg">Franchise dominances and rivalries.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Most Wins" value="MI 154" subtitle="All-time match wins" />
        <StatCard title="Best Win %" value="RCB 61.5%" subtitle="Highest historical win rate" />
        <StatCard title="CSK vs MI" value="20-21" subtitle="Most balanced rivalry" />
      </div>

      <div className="mb-8">
        <SectionChart title="All-Time Win Rate by Team" description="Sorting teams by their historical win percentage.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              layout="vertical"
              data={TEAMS.allTime} 
              margin={{ top: 20, right: 30, left: 120, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94a3b8" domain={[0, 100]} />
              <YAxis dataKey="team" type="category" stroke="#94a3b8" width={180} interval={0} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="pct" name="Win %" fill="#14b8a6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <InsightBox text="Gujarat Titans hold the best win % among teams with 50+ games played." />
    </div>
  );
}
