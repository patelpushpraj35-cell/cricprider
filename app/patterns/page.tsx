'use client';

import { SURPRISES, HIDDEN_PATTERNS } from '@/data/ipl_data';
import SectionChart from '@/components/SectionChart';
import InsightBox from '@/components/InsightBox';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PIE_COLORS = ['#3b82f6', '#f97316', '#22c55e', '#a855f7', '#ec4899', '#14b8a6', '#f59e0b'];

export default function PatternsAnalysis() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Hidden Patterns & Surprises</h1>
        <p className="text-slate-400 text-lg">10 major discoveries from 19 seasons of IPL data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {SURPRISES.map((surprise) => (
          <div key={surprise.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-white">{surprise.id}. {surprise.title}</h3>
              <span className={`px-2 py-1 text-xs font-bold rounded-md whitespace-nowrap ${surprise.impact === 'HIGH' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {surprise.impact} IMPACT
              </span>
            </div>
            <p className="text-orange-400 font-medium mb-3">{surprise.stat}</p>
            <p className="text-slate-300 text-sm leading-relaxed mt-auto">{surprise.detail}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">Deep Dive Charts</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <SectionChart title="Average Innings Score by Season" description="The steady climb to 180+ averages in modern IPL.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={HIDDEN_PATTERNS.seasonAvgScore} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={['auto', 'auto']} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="avg" name="Avg Score" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Six Rate by Season" description="Six hitting has more than doubled since 2009.">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={HIDDEN_PATTERNS.sixRateBySeason} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Area type="monotone" dataKey="rate" name="Sixes per 100 balls" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Boundary % of Runs" description="67.9% of all runs are now boundaries.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={HIDDEN_PATTERNS.boundaryPctOfRuns} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="pct" name="Boundary %" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Dot Ball % by Season" description="The steady decline of dot balls.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={HIDDEN_PATTERNS.dotBallPctBySeason} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="season" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="pct" name="Dot Ball %" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Average Runs per Over" description="The dip in over 7 and the peak in over 20.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={HIDDEN_PATTERNS.avgRunsPerOver} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="over" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="avg" name="Avg Runs/Ball" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Wicket Type Distribution" description="Caught dismissals are king in T20.">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={HIDDEN_PATTERNS.wicketTypeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="pct"
                nameKey="type"
              >
                {HIDDEN_PATTERNS.wicketTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Highest Team Totals" description="SRH redefined batting in 2024 and 2025.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={HIDDEN_PATTERNS.highestTeamTotals} margin={{ top: 20, right: 30, left: 120, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94a3b8" domain={['dataMin - 10', 'auto']} />
              <YAxis dataKey="team" type="category" stroke="#94a3b8" width={180} interval={0} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="score" name="Score" fill="#f97316" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Venue Bat-First Win Rates" description="Pune and Chennai are fortresses for defending totals.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={HIDDEN_PATTERNS.venuesBatFirst} margin={{ top: 20, right: 30, left: 180, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94a3b8" domain={[0, 100]} />
              <YAxis dataKey="venue" type="category" stroke="#94a3b8" width={220} interval={0} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="batFirstWinPct" name="Bat First Win %" fill="#22c55e" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>

        <SectionChart title="Top Century Partnerships" description="Kohli features heavily in the most prolific duos.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={HIDDEN_PATTERNS.topPartnerships} margin={{ top: 20, right: 30, left: 180, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="pair" type="category" stroke="#94a3b8" width={220} interval={0} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="centuries" name="100+ Stands" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionChart>
      </div>

      <InsightBox text="The game has fundamentally changed since 2009. The numbers suggest the 'T20 template' is constantly evolving, favoring pure aggression over accumulation." />
    </div>
  );
}
