"use client";

import Link from "next/link";
import { ArrowUpRight, Activity, Trophy, Star, Compass } from "lucide-react";
import { currentUser } from "@/lib/data";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function ProfileScreen() {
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
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-white font-medium">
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
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        {/* Profile Header */}
        <header className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="flex items-center gap-6">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">{currentUser.name}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>{currentUser.branch}</span>
                <span>•</span>
                <span>{currentUser.year}</span>
                <span>•</span>
                <span>{currentUser.gpa} GPA</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Velocity Score</p>
              <div className="flex items-center gap-1 text-green-400 font-medium">
                <ArrowUpRight className="w-4 h-4" />
                Up {currentUser.velocityScore} pts this semester
              </div>
            </div>
            <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 font-medium">
              {currentUser.tier}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column: Stats & Radar */}
          <div className="xl:col-span-1 flex flex-col gap-8">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <h3 className="text-sm font-medium mb-6">Domain Mastery</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={currentUser.radarData}>
                    <PolarGrid stroke="#333" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name={currentUser.name} dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <h3 className="text-sm font-medium mb-4">Rankings</h3>
              <div className="flex flex-col gap-4">
                {currentUser.domains.map((domain, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{domain.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">{domain.xp.toLocaleString()} XP</span>
                      <span className="px-2 py-0.5 rounded bg-white/10 text-xs font-medium">{domain.rank}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Proof of Work Feed */}
          <div className="xl:col-span-2">
            <h2 className="text-xl font-bold mb-6">Proof of Work</h2>
            <div className="flex flex-col gap-4">
              {currentUser.activityFeed.map((activity) => (
                <div key={activity.id} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-[#111] flex items-center justify-center border border-white/5 shrink-0">
                    {activity.type === 'github' ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-gray-300"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                    ) : activity.type === 'leetcode' ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-yellow-500"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.543l1.167 1.176 1.155 1.162.775.78a2.533 2.533 0 0 0 3.585-.023l.02-.02 1.488-1.481.04-.04a.286.286 0 0 0 .046-.401.29.29 0 0 0-.097-.075c-.219-.115-.55-.26-1.12-.524l-.193-.092c-.066-.03-.131-.061-.194-.093l-.133-.067c-.201-.1-.383-.191-.539-.267a.384.384 0 0 0-.174-.04.4.4 0 0 0-.256.095l-1.393 1.391a3.02 3.02 0 0 1-2.148.882 3.064 3.064 0 0 1-2.18-.89l-.75-.756-1.166-1.176-1.156-1.163a3.52 3.52 0 0 1-.77-1.042 3.57 3.57 0 0 1-.22-.647 3.425 3.425 0 0 1 .035-1.528 3.528 3.528 0 0 1 .081-.334 3.328 3.328 0 0 1 .74-1.282l3.868-4.14 5.418-5.799a.301.301 0 0 1 .222-.095.31.31 0 0 1 .223.1l6.096 6.529a.294.294 0 0 1 .08.204.288.288 0 0 1-.08.204l-2.025 2.164a.428.428 0 0 0-.12.289.418.418 0 0 0 .12.289l.86.873a.442.442 0 0 0 .307.126.43.43 0 0 0 .306-.126l2.946-3.151a1.365 1.365 0 0 0 .4-1.04 1.378 1.378 0 0 0-.411-1.002L14.444.442A1.377 1.377 0 0 0 13.483 0zm-2.083 14.156a.446.446 0 0 0-.317.135l-1.924 1.954a.42.42 0 0 0-.125.3.43.43 0 0 0 .125.301l.859.874a.434.434 0 0 0 .306.126.425.425 0 0 0 .305-.126l1.924-1.954a.417.417 0 0 0 .125-.3.427.427 0 0 0-.125-.302l-.859-.873a.433.433 0 0 0-.294-.135z"/></svg>
                    ) : (
                      <Trophy className="w-5 h-5 text-blue-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-1">{activity.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{activity.time}</span>
                      {activity.verified && (
                        <span className="flex items-center gap-1 text-green-400 font-medium">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                          Verified Source
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-blue-400">
                      {activity.xp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
