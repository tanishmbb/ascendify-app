"use client";

import Link from "next/link";
import { Activity, Trophy, Star, Compass, Swords, Clock, ChevronRight } from "lucide-react";

export default function ChallengeScreen() {
  return (
    <div className="flex h-screen bg-[#0A0A0A] text-white overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/5 flex flex-col p-6 shrink-0">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">A</div>
          <span className="font-semibold tracking-tight">Ascendify</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <Link href="/pulse" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Activity className="w-4 h-4" /> Pulse
          </Link>
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Trophy className="w-4 h-4" /> Living Resume
          </Link>
          <Link href="/leaderboard" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Star className="w-4 h-4" /> Leaderboard
          </Link>
          <Link href="/challenge" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-white font-medium">
            <Compass className="w-4 h-4" /> Duels
          </Link>
          <Link href="/sync" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors mt-8">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            Sync Proof
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto relative">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold mb-2">Live Duels</h1>
            <p className="text-gray-400">Challenge higher-tier students. Swap ranks. Prove your skill under pressure.</p>
          </div>
        </header>

        {/* Sponsor Banner */}
        <div className="w-full bg-gradient-to-r from-blue-900/40 to-transparent border border-blue-500/20 rounded-xl p-4 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded flex items-center justify-center text-blue-900 font-black text-xl tracking-tighter">
              TCS
            </div>
            <div>
              <p className="font-semibold text-blue-100">TCS is sponsoring this duel arena.</p>
              <p className="text-sm text-blue-300">Winner of the featured match receives a fast-track interview invite.</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-blue-500/20 text-blue-300 text-sm font-medium rounded-lg">
            Recruiter Spectating
          </div>
        </div>

        {/* Active Duel Arena */}
        <div className="relative w-full rounded-3xl overflow-hidden border border-white/10 bg-[#111] p-12 flex flex-col items-center">
          
          <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-bold tracking-widest uppercase">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            Live Match
          </div>

          <div className="absolute top-6 right-6 flex items-center gap-2 text-gray-400 font-medium font-mono text-xl">
            <Clock className="w-5 h-5 text-blue-400" />
            14:32
          </div>

          <h2 className="text-xl text-gray-400 font-medium mb-12 text-center">
            Domain: <span className="text-white">Logic & Data Structures</span><br/>
            Task: <span className="text-white text-lg">"Optimize Graph Traversal"</span>
          </h2>

          <div className="flex items-center justify-center gap-16 w-full max-w-4xl">
            {/* Challenger */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" className="w-32 h-32 rounded-2xl bg-white/5 border-2 border-amber-500 mb-4" />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-full whitespace-nowrap">
                  Rank 89 (Challenger)
                </div>
              </div>
              <h3 className="text-2xl font-bold mt-4">Rahul K</h3>
              <p className="text-gray-400 font-mono mt-2">1,240 Elo</p>
            </div>

            {/* VS */}
            <div className="flex flex-col items-center justify-center relative">
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center animate-pulse">
                <Swords className="w-8 h-8 text-red-400" />
              </div>
            </div>

            {/* Defender */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha" className="w-32 h-32 rounded-2xl bg-white/5 border-2 border-blue-500 mb-4" />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full whitespace-nowrap">
                  Rank 4 (Defender)
                </div>
              </div>
              <h3 className="text-2xl font-bold mt-4">Sneha R</h3>
              <p className="text-gray-400 font-mono mt-2">1,850 Elo</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-sm text-gray-500 mb-2">If Challenger wins: <span className="text-green-400">+500 XP (Giant Slayer Bonus)</span></p>
            <p className="text-sm text-gray-500">If Defender wins: <span className="text-blue-400">+100 Defense XP</span></p>
          </div>
        </div>

      </main>
    </div>
  );
}
