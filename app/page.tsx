import Link from 'next/link';
import { OVERVIEW, SURPRISES } from '@/data/ipl_data';
import StatCard from '@/components/StatCard';
import InsightBox from '@/components/InsightBox';
import { PieChartIcon, BarChart3Icon, UsersIcon, TargetIcon, ZapIcon, InfoIcon, TrendingUpIcon } from 'lucide-react';

const NAV_CARDS = [
  { title: 'Toss Impact', desc: 'Does the toss really win matches?', icon: PieChartIcon, href: '/toss', color: 'text-orange-500' },
  { title: 'Phase Analysis', desc: 'Powerplay, Middle, and Death overs', icon: BarChart3Icon, href: '/phase', color: 'text-blue-500' },
  { title: 'Batters', desc: 'Who dominates the crease?', icon: ZapIcon, href: '/batters', color: 'text-green-500' },
  { title: 'Bowlers', desc: 'The game changers with the ball', icon: TargetIcon, href: '/bowlers', color: 'text-red-500' },
  { title: 'Teams', desc: 'Franchise dominances and rivalries', icon: UsersIcon, href: '/teams', color: 'text-purple-500' },
  { title: 'Hidden Patterns', desc: '10 Surprising Discoveries', icon: InfoIcon, href: '/patterns', color: 'text-teal-500' },
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 mb-4 tracking-tight">
          IPL Crunch &apos;26 — Analytics Dashboard
        </h1>
        <p className="text-xl text-slate-400 font-medium">
          {OVERVIEW.seasonsCount} seasons | {OVERVIEW.totalMatches.toLocaleString()} matches | {OVERVIEW.totalBalls.toLocaleString()} balls analyzed
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
        <StatCard title="Total Matches" value={OVERVIEW.totalMatches.toLocaleString()} />
        <StatCard title="Total Seasons" value={OVERVIEW.seasonsCount} />
        <StatCard title="Highest Score" value={OVERVIEW.highestTeamTotal} subtitle="SRH (2024)" />
        <StatCard title="Toss-Win Match-Win %" value={`${OVERVIEW.tossWinMatchWinPct}%`} />
        <StatCard title="Avg Innings Score" value={OVERVIEW.avgInningsScore} />
        <StatCard title="Six Rate 2026" value="8.36" subtitle="Per 100 balls" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {NAV_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.title} href={card.href} className="group">
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-orange-500 transition-all duration-300 shadow-sm hover:shadow-orange-500/20 h-full flex flex-col">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-slate-700 p-3 rounded-xl group-hover:bg-slate-600 transition-colors">
                    <Icon className={`w-8 h-8 ${card.color}`} />
                  </div>
                  <h2 className="text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">{card.title}</h2>
                </div>
                <p className="text-slate-400 text-lg leading-relaxed">{card.desc}</p>
                <div className="mt-auto pt-4 flex items-center text-sm font-semibold text-orange-500">
                  Explore Analysis <TrendingUpIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">10 Surprising Discoveries</h2>
            <p className="text-slate-400">Key insights that challenge conventional cricket wisdom.</p>
          </div>
          <Link href="/patterns" className="text-orange-500 hover:text-orange-400 font-semibold mb-2">
            View all →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SURPRISES.slice(0, 3).map((surprise) => (
            <div key={surprise.id} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-2">{surprise.title}</h3>
              <p className="text-orange-400 font-medium mb-3">{surprise.stat}</p>
              <p className="text-slate-300 line-clamp-3 mb-4 flex-grow">{surprise.detail}</p>
            </div>
          ))}
        </div>
      </div>
      
      <InsightBox text="The data tells a clear story: The modern IPL is a completely different game from the early seasons. Power, intent, and fielding decisions reign supreme." />
    </div>
  );
}
