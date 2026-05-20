"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, Trophy, Star, Compass, ChevronUp, ChevronDown, Minus } from "lucide-react";
import { leaderboardData } from "@/lib/data";

export default function LeaderboardScreen() {
  const [activeTab, setActiveTab] = useState("Logic & DS");
  const tabs = ["Logic & DS", "Technical Dev", "Soft Skills", "Volunteering", "UI/UX"];

  const currentData = leaderboardData[activeTab as keyof typeof leaderboardData] || [];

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
          <Link href="/leaderboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-white font-medium">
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
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Campus Leaderboard</h1>
          <p className="text-gray-400">Discover top talent across different domains. Nobody is average everywhere.</p>
        </header>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 border-b border-white/5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab 
                  ? "bg-white text-black" 
                  : "bg-transparent text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-sm text-gray-400">
                <th className="py-4 px-6 font-medium w-24">Rank</th>
                <th className="py-4 px-6 font-medium">Student</th>
                <th className="py-4 px-6 font-medium">Tier</th>
                <th className="py-4 px-6 font-medium text-right">Domain XP</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((student, i) => (
                  <tr key={i} className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors ${student.name === 'Ananya P' ? 'bg-blue-500/5' : ''}`}>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-lg w-6">{student.rank}</span>
                        {student.trend === 'up' && <ChevronUp className="w-4 h-4 text-green-400" />}
                        {student.trend === 'down' && <ChevronDown className="w-4 h-4 text-red-400" />}
                        {student.trend === 'flat' && <Minus className="w-4 h-4 text-gray-500" />}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10" />
                        <span className="font-semibold">{student.name}</span>
                        {student.name === 'Ananya P' && activeTab === 'Soft Skills' && (
                          <span className="ml-2 px-2 py-0.5 rounded text-xs bg-amber-500/20 text-amber-400 border border-amber-500/20">
                            Recruiter Interest
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-300">{student.tier}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="font-medium text-blue-400">{student.xp.toLocaleString()}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-gray-500">
                    No data available for this domain yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {activeTab === 'Soft Skills' && (
          <div className="mt-8 p-4 rounded-xl bg-green-500/10 border border-green-500/20 max-w-2xl">
            <p className="text-sm text-green-400">
              <span className="font-bold text-white">Notice:</span> Ananya P is rank 89 in Logic & DS, but rank 4 in Soft Skills. In a traditional system, she is "average." In Ascendify, she is elite — and a consulting firm just sent her a recruiter interest notification.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
