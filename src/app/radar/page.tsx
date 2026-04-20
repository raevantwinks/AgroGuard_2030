"use client";

import React from "react";
import { GlassCard } from "@/components/GlassCard";
import { 
  Radar, 
  MapPin, 
  AlertCircle, 
  ShieldAlert,
  ChevronRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { motion } from "framer-motion";

const radarData = [
  { day: "Day 1", Cameron: 20, Kundasang: 15, Lojing: 10 },
  { day: "Day 5", Cameron: 25, Kundasang: 18, Lojing: 12 },
  { day: "Day 10", Cameron: 45, Kundasang: 30, Lojing: 25 },
  { day: "Day 15", Cameron: 60, Kundasang: 45, Lojing: 35 },
  { day: "Day 20", Cameron: 55, Kundasang: 70, Lojing: 50 },
  { day: "Day 25", Cameron: 40, Kundasang: 65, Lojing: 80 },
  { day: "Day 30", Cameron: 35, Kundasang: 50, Lojing: 75 },
];

const THREAT_LOG = [
  { region: "Cameron Highlands", threat: "Spider Mite", probability: "High", trend: "Rising" },
  { region: "Kundasang", threat: "Cabbage Looper", probability: "Medium", trend: "Stable" },
  { region: "Lojing", threat: "Whitefly", probability: "Critical", trend: "Rising" },
  { region: "Cameron Highlands", threat: "Early Blight", probability: "Low", trend: "Falling" },
];

export default function RadarPage() {
  return (
    <div className="space-y-8">
      <header>
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white flex items-center gap-3"
        >
          Predictive Outbreak <span className="text-neon-yellow neon-glow-yellow">Radar</span>
          <Radar className="text-neon-yellow w-8 h-8" />
        </motion.h1>
        <p className="text-gray-400">30-day pest & disease probability forecast using ML models.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Radar Chart */}
        <GlassCard className="lg:col-span-2 h-[450px] border-neon-yellow/20">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-semibold text-white">Threat Probability Over 30 Days</h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Model: AgroGuard-V4 (Neural Net)</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-green" />
                <span className="text-[10px] text-gray-400">Cameron</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-cyan" />
                <span className="text-[10px] text-gray-400">Kundasang</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-yellow" />
                <span className="text-[10px] text-gray-400">Lojing</span>
              </div>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={radarData}>
                <defs>
                  <linearGradient id="colorCameron" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00ff88" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00ff88" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorKundasang" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00d9ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLojing" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f0ff42" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f0ff42" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(2, 20, 12, 0.9)", border: "1px solid rgba(240, 255, 66, 0.2)", borderRadius: "8px" }}
                />
                <Area type="monotone" dataKey="Cameron" stroke="#00ff88" fillOpacity={1} fill="url(#colorCameron)" strokeWidth={2} />
                <Area type="monotone" dataKey="Kundasang" stroke="#00d9ff" fillOpacity={1} fill="url(#colorKundasang)" strokeWidth={2} />
                <Area type="monotone" dataKey="Lojing" stroke="#f0ff42" fillOpacity={1} fill="url(#colorLojing)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Threat Log */}
        <GlassCard className="border-red-500/20 bg-red-500/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Live Threat Log</h3>
            <ShieldAlert className="text-red-500 animate-pulse" />
          </div>
          <div className="space-y-4 overflow-y-auto max-h-[320px] scrollbar-thin pr-2">
            {THREAT_LOG.map((log, i) => (
              <div key={i} className="p-4 rounded-xl bg-deep-green border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-gray-500" />
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">{log.region}</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    log.probability === "Critical" ? "bg-red-500/20 text-red-500" : 
                    log.probability === "High" ? "bg-orange-500/20 text-orange-500" : "bg-blue-500/20 text-blue-500"
                  }`}>
                    {log.probability}
                  </span>
                </div>
                <h4 className="text-white font-medium flex items-center justify-between">
                  {log.threat}
                  <ChevronRight size={14} className="text-gray-600 group-hover:translate-x-1 transition-transform" />
                </h4>
                <div className="mt-2 flex items-center gap-2">
                  <AlertCircle size={12} className="text-neon-yellow" />
                  <span className="text-xs text-gray-400">Trend: {log.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="bg-neon-yellow/5 border-neon-yellow/10">
        <div className="flex items-start gap-6">
          <div className="p-4 rounded-2xl bg-neon-yellow/10 text-neon-yellow shrink-0">
            <AlertCircle size={32} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Regional Lockdown Suggestion</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Based on the 80% probability of Whitefly outbreak in the Lojing region by Day 25, we recommend preemptive biological control measures. Coordinate with regional agricultural officers to initiate greenhouse isolation protocols.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
