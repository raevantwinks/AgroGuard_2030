"use client";

import { GlassCard } from "@/components/GlassCard";
import { 
  TrendingUp, 
  AlertTriangle, 
  Droplets, 
  Thermometer, 
  Wind,
  CheckCircle2
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  AreaChart, 
  Area 
} from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "Mon", yield: 400 },
  { name: "Tue", yield: 300 },
  { name: "Wed", yield: 500 },
  { name: "Thu", yield: 450 },
  { name: "Fri", yield: 600 },
  { name: "Sat", yield: 550 },
  { name: "Sun", yield: 700 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold text-white tracking-tight"
          >
            Command <span className="text-neon-green neon-glow">Center</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mt-2"
          >
            Real-time agricultural intelligence overview.
          </motion.p>
        </div>
        <GlassCard className="py-2 px-4 border-neon-cyan/20">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-sm font-mono text-neon-cyan uppercase tracking-wider">08:42:12 UTC</span>
          </div>
        </GlassCard>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Farm Health Index */}
        <GlassCard delay={0.1} className="relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-white">Farm Health Index</h3>
              <CheckCircle2 className="text-neon-green w-6 h-6" />
            </div>
            <div className="flex items-center justify-center py-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="transparent"
                    stroke="rgba(0, 255, 136, 0.1)"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="transparent"
                    stroke="var(--color-neon-green)"
                    strokeWidth="8"
                    strokeDasharray="364.4"
                    initial={{ strokeDashoffset: 364.4 }}
                    animate={{ strokeDashoffset: 364.4 * 0.12 }} // 88%
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                    className="neon-glow"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">88%</span>
                  <span className="text-[10px] text-neon-green uppercase font-bold tracking-widest">Optimal</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 text-center mt-2">
              Increase of <span className="text-neon-green">+4.2%</span> from last week
            </p>
          </div>
        </GlassCard>

        {/* Active Alerts */}
        <GlassCard delay={0.2} className="border-neon-yellow/20">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-lg font-semibold text-white">Active Alerts</h3>
            <AlertTriangle className="text-neon-yellow w-6 h-6" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-neon-yellow/5 border border-neon-yellow/20 rounded-xl">
              <div className="w-2 h-2 rounded-full bg-neon-yellow animate-ping" />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">Soil Moisture Low</p>
                <p className="text-xs text-gray-400">Sector B-12 • 2m ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl opacity-60">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">Pest Activity Warning</p>
                <p className="text-xs text-gray-400">Sector A-04 • 1h ago</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Mini Stats Grid */}
        <div className="space-y-4">
          <GlassCard delay={0.3} className="py-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-neon-cyan/10 rounded-lg">
                <Droplets className="text-neon-cyan w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Avg Soil Moisture</p>
                <p className="text-xl font-bold text-white">42.8%</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard delay={0.4} className="py-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-neon-yellow/10 rounded-lg">
                <Thermometer className="text-neon-yellow w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Avg Temperature</p>
                <p className="text-xl font-bold text-white">28.4°C</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard delay={0.5} className="py-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-neon-green/10 rounded-lg">
                <Wind className="text-neon-green w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Air Quality</p>
                <p className="text-xl font-bold text-white">Good (92)</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Yield Projection Chart */}
      <GlassCard delay={0.6} className="h-[400px]">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white">Weekly Crop Yield Projection</h3>
            <p className="text-sm text-gray-400">Estimated output vs Actual (kg)</p>
          </div>
          <TrendingUp className="text-neon-green w-6 h-6" />
        </div>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-neon-green)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--color-neon-green)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                stroke="#4b5563" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#4b5563" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `${value}kg`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(2, 20, 12, 0.9)", 
                  border: "1px solid rgba(0, 255, 136, 0.2)",
                  borderRadius: "12px"
                }}
                itemStyle={{ color: "#00ff88" }}
              />
              <Area 
                type="monotone" 
                dataKey="yield" 
                stroke="var(--color-neon-green)" 
                fillOpacity={1} 
                fill="url(#colorYield)" 
                strokeWidth={3}
                className="neon-glow"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}
