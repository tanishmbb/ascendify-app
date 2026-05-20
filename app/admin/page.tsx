"use client";

import Link from "next/link";
import { BarChart3, Users, AlertTriangle, Download, ArrowUpRight } from "lucide-react";
import { adminStats } from "@/lib/data";

export default function AdminDashboardScreen() {
  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/5 flex flex-col p-6 shrink-0 bg-[#0A0A0A]">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold">A</div>
          <span className="font-semibold tracking-tight">Ascendify Admin</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-white font-medium">
            <BarChart3 className="w-4 h-4" /> Overview
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Users className="w-4 h-4" /> Students
          </Link>
        </nav>
        
        <Link href="/" className="text-sm text-gray-500 hover:text-white transition-colors">
          Return to Student View
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-2">College Talent Dashboard</h1>
            <p className="text-gray-400">Malla Reddy University Overview</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition-colors">
            <Download className="w-4 h-4" />
            Download Placement Report
          </button>
        </header>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <p className="text-sm text-gray-400 font-medium mb-1">Total Monitored Students</p>
            <div className="text-4xl font-bold">{adminStats.totalStudents.toLocaleString()}</div>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 relative overflow-hidden">
            <p className="text-sm text-green-400 font-medium mb-1">Placement Ready</p>
            <div className="flex items-end gap-3">
              <div className="text-4xl font-bold text-white">{adminStats.placementReady}</div>
              <div className="flex items-center text-sm text-green-400 mb-1 font-medium">
                <ArrowUpRight className="w-4 h-4" />
                +42 this week
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Top 20% in at least one domain</p>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-red-400 font-medium mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" /> Weak Cohort Alert
                </p>
                <div className="text-2xl font-bold text-white mb-1">{adminStats.weakDomain}</div>
                <p className="text-sm text-gray-400">{adminStats.weakDomainStat} of students under 50 XP</p>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-red-500/20 text-red-400 text-xs font-medium rounded hover:bg-red-500/30 transition-colors">
              Recommend Workshop →
            </button>
          </div>
        </div>

        {/* Heatmap Section */}
        <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5">
          <h2 className="text-lg font-bold mb-6">College Skill Heatmap</h2>
          <div className="flex flex-col gap-4">
            {adminStats.heatmapData.map((domain, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-gray-300">{domain.name}</div>
                <div className="flex-1 flex h-8 rounded overflow-hidden">
                  <div 
                    className="bg-green-500/80 hover:bg-green-400 transition-colors cursor-pointer group relative flex items-center justify-center text-xs font-bold text-green-900" 
                    style={{ width: `${domain.strong}%` }}
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">Top 20%</span>
                  </div>
                  <div 
                    className="bg-gray-600/50 hover:bg-gray-500/60 transition-colors cursor-pointer group relative flex items-center justify-center text-xs font-bold text-gray-300" 
                    style={{ width: `${domain.average}%` }}
                  >
                  </div>
                  <div 
                    className="bg-red-500/80 hover:bg-red-400 transition-colors cursor-pointer group relative flex items-center justify-center text-xs font-bold text-red-900" 
                    style={{ width: `${domain.weak}%` }}
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">Bottom 50%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center gap-6 mt-8 pt-6 border-t border-white/5 text-xs font-medium text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-green-500/80"></div> Elite / Ready
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-gray-600/50"></div> Developing
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-500/80"></div> At Risk
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
