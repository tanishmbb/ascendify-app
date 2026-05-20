import Link from "next/link";
import { ArrowRight, Trophy, Zap, Network } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-white">
      {/* Navigation */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-lg">A</div>
          <span className="text-xl font-semibold tracking-tight">Ascendify</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          <Link href="/pulse" className="hover:text-white transition-colors">Pulse</Link>
          <Link href="/profile" className="hover:text-white transition-colors">Living Resume</Link>
          <Link href="/leaderboard" className="hover:text-white transition-colors">Leaderboard</Link>
        </nav>
        <Link 
          href="/pulse"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium"
        >
          Enter Demo
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Live at Malla Reddy University
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mb-6">
          Stop writing resumes. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
            Start building proof.
          </span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mb-12">
          4,200 students graduate every year. Recruiters interview 300 of them.
          The other 3,900 had no way to prove what they could actually do. Until now.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link 
            href="/pulse"
            className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2 transition-all hover:scale-105"
          >
            Launch Prototype <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            href="/admin"
            className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium flex items-center gap-2 transition-all"
          >
            View Admin Dashboard
          </Link>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full text-left">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium mb-2">Dynamic XP System</h3>
            <p className="text-gray-400 text-sm">Real actions convert into verified XP. Solve a LeetCode hard, earn points instantly.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mb-4 text-amber-400">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium mb-2">Domain Meritocracy</h3>
            <p className="text-gray-400 text-sm">Not everyone is a full-stack dev. Rank in the top 10% for Soft Skills or System Architecture.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mb-4 text-green-400">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium mb-2">Live Proof via APIs</h3>
            <p className="text-gray-400 text-sm">Zero manual entry. We sync directly with GitHub, LeetCode, and campus event logs.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
