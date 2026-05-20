"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, Trophy, Star, Compass, Github, Loader2, ArrowRight } from "lucide-react";

export default function SyncScreen() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSync = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;

    setStatus("loading");
    
    try {
      const res = await fetch("/api/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to sync");
      }

      setResult(data);
      setStatus("success");
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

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
          <Link href="/challenge" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Compass className="w-4 h-4" /> Duels
          </Link>
          <Link href="/sync" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-white font-medium mt-8">
            <Github className="w-4 h-4" />
            Sync Proof
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0A0A0A] to-[#0A0A0A]">
        
        <div className="max-w-md w-full">
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
              <Github className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Connect GitHub</h1>
            <p className="text-gray-400 text-sm">We'll scan your public repositories, languages, and commits to generate your verified XP.</p>
          </div>

          {status === "idle" || status === "error" ? (
            <form onSubmit={handleSync} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="GitHub Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-[#111] border border-white/10 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                  required
                />
                {status === "error" && (
                  <span className="text-red-400 text-sm px-1">{errorMsg}</span>
                )}
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                Sync Now <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : status === "loading" ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-6" />
              <div className="space-y-2 text-center text-sm text-gray-400 animate-pulse">
                <p>Authenticating...</p>
                <p>Scanning repositories...</p>
                <p>Calculating Technical XP...</p>
              </div>
            </div>
          ) : result ? (
            <div className="p-6 rounded-2xl bg-[#111] border border-white/10 relative overflow-hidden animate-in fade-in zoom-in duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <img src={result.avatar} alt="Avatar" className="w-16 h-16 rounded-full border border-white/10" />
                <div>
                  <h3 className="font-bold text-xl">{result.name}</h3>
                  <a href={`https://github/${result.username}`} target="_blank" className="text-blue-400 text-sm hover:underline">@{result.username}</a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Rank Generated</p>
                  <p className="font-semibold text-white">{result.rank}</p>
                </div>
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-blue-300 uppercase tracking-wider mb-1">Tier</p>
                  <p className="font-bold text-blue-400">{result.tier}</p>
                </div>
              </div>

              <div className="text-center pb-6 mb-6 border-b border-white/5 relative z-10">
                <p className="text-sm text-gray-400 mb-1">Verified Technical XP</p>
                <p className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">
                  +{result.totalXP.toLocaleString()}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10 justify-center">
                <span className="px-3 py-1 rounded bg-white/5 text-xs text-gray-300">{result.stats.repos} Repos</span>
                <span className="px-3 py-1 rounded bg-white/5 text-xs text-gray-300">{result.stats.stars} Stars</span>
                {result.stats.languages.map((lang: string) => (
                  <span key={lang} className="px-3 py-1 rounded bg-white/5 text-xs text-gray-300">{lang}</span>
                ))}
              </div>

              <div className="mt-8 relative z-10">
                 <button onClick={() => setStatus("idle")} className="w-full py-3 bg-white/5 text-white font-medium rounded-xl hover:bg-white/10 transition-colors">
                  Sync Another Account
                </button>
              </div>
            </div>
          ) : null}
          
        </div>
      </main>
    </div>
  );
}
