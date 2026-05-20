import Link from "next/link";
import { Bell, Trophy, Compass, Star, ChevronRight, Activity } from "lucide-react";
import { campusFeed, currentUser } from "@/lib/data";

export default function PulseScreen() {
  return (
    <div className="flex h-screen bg-[#0A0A0A] text-white overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/5 flex flex-col p-6">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">A</div>
          <span className="font-semibold tracking-tight">Ascendify</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <Link href="/pulse" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-white font-medium">
            <Activity className="w-4 h-4" /> Pulse
          </Link>
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Trophy className="w-4 h-4" /> Living Resume
          </Link>
          <Link href="/leaderboard" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Star className="w-4 h-4" /> Leaderboard
          </Link>
          <Link href="/challenge" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Compass className="w-4 h-4" /> Duels
          </Link>
          <Link href="/sync" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors mt-8">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            Sync Proof
          </Link>
        </nav>
        
        <div className="mt-auto flex items-center gap-3 px-3 py-2">
          <img src={currentUser.avatar} alt="Profile" className="w-8 h-8 rounded-full bg-white/10" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{currentUser.name}</span>
            <span className="text-xs text-blue-400">{currentUser.tier}</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-1">Campus Pulse</h1>
            <p className="text-sm text-gray-400">Live feed of verified achievements.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              142 active now
            </div>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors relative">
              <Bell className="w-5 h-5 text-gray-400" />
              <div className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-blue-500 border-2 border-[#0A0A0A]"></div>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Feed Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Live Activity</h2>
            </div>
            
            {campusFeed.map((item, i) => (
              <div key={item.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-4 items-start group hover:bg-white/[0.04] transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white/5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{item.user}</span> <span className="text-gray-300">{item.action}</span>
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">{item.domain}</span>
                    <span className="text-xs text-gray-500">{item.time}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors mt-1" />
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            
            {/* Quick Stats */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-blue-900/20 to-transparent border border-blue-500/20">
              <h3 className="text-sm font-medium text-blue-200 mb-4">Your Progress</h3>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold">{currentUser.totalXp.toLocaleString()}</span>
                <span className="text-blue-400 text-sm mb-1">XP</span>
              </div>
              <div className="w-full bg-blue-950 rounded-full h-1.5 mb-2">
                <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <p className="text-xs text-blue-300/70">1,500 XP to reach Grandmaster</p>
            </div>

            {/* Daily Quest */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium">Daily Quest</h3>
                <span className="text-xs text-gray-500">Ends in 4h</span>
              </div>
              <div className="p-4 rounded-xl bg-[#111] border border-white/5 mb-4">
                <p className="text-sm font-medium mb-1">Complete 2 Medium problems today</p>
                <p className="text-xs text-gray-400">Move from 34th to 29th percentile in Logic & DS</p>
              </div>
              <button className="w-full py-2.5 rounded-lg bg-white text-black font-medium text-sm hover:bg-gray-200 transition-colors">
                Accept Quest (+300 XP)
              </button>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}
