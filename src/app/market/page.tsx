"use client";

import React from "react";
import { GlassCard } from "@/components/GlassCard";
import { 
  TrendingUp, 
  ShoppingBag, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  Calculator
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import { motion } from "framer-motion";

const marketData = [
  { time: "08:00", Tomato: 4.5, Cabbage: 2.8, Strawberry: 12.0 },
  { time: "10:00", Tomato: 4.8, Cabbage: 2.9, Strawberry: 11.5 },
  { time: "12:00", Tomato: 4.2, Cabbage: 3.1, Strawberry: 12.5 },
  { time: "14:00", Tomato: 4.6, Cabbage: 3.0, Strawberry: 13.0 },
  { time: "16:00", Tomato: 5.1, Cabbage: 2.7, Strawberry: 14.2 },
  { time: "18:00", Tomato: 4.9, Cabbage: 2.5, Strawberry: 13.8 },
];

const COMMODITIES = [
  { name: "Tomatoes", price: "RM 4.90", change: "+12%", trend: "up", color: "text-red-400" },
  { name: "Cabbage", price: "RM 2.50", change: "-4%", trend: "down", color: "text-green-400" },
  { name: "Strawberries", price: "RM 13.80", change: "+18%", trend: "up", color: "text-pink-400" },
];

export default function MarketPage() {
  return (
    <div className="space-y-8">
      <header>
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white flex items-center gap-3"
        >
          Market <span className="text-neon-cyan neon-glow-cyan">Intelligence</span>
          <ShoppingBag className="text-neon-cyan w-8 h-8" />
        </motion.h1>
        <p className="text-gray-400">Real-time commodity price tracking and profit optimization.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COMMODITIES.map((item, i) => (
          <GlassCard key={item.name} delay={i * 0.1}>
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs text-gray-500 uppercase tracking-widest font-mono">Real-time</span>
              {item.trend === "up" ? (
                <div className="flex items-center gap-1 text-neon-green text-xs font-bold">
                  <ArrowUpRight size={14} /> {item.change}
                </div>
              ) : (
                <div className="flex items-center gap-1 text-red-400 text-xs font-bold">
                  <ArrowDownRight size={14} /> {item.change}
                </div>
              )}
            </div>
            <h3 className="text-lg font-bold text-white">{item.name}</h3>
            <p className={`text-3xl font-bold ${item.color} mt-2`}>{item.price} <span className="text-sm text-gray-500">/ kg</span></p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Market Trends Chart */}
        <GlassCard className="lg:col-span-2 h-[400px]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-semibold text-white">Intraday Price Volatility</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-[10px] text-gray-400">Tomato</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-[10px] text-gray-400">Cabbage</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-pink-400" />
                <span className="text-[10px] text-gray-400">Strawberry</span>
              </div>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={marketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `RM${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(2, 20, 12, 0.9)", border: "1px solid rgba(0, 217, 255, 0.2)", borderRadius: "8px" }}
                />
                <Line type="monotone" dataKey="Tomato" stroke="#f87171" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="Cabbage" stroke="#4ade80" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="Strawberry" stroke="#f472b6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* AI Profit Optimizer */}
        <GlassCard className="border-neon-cyan/20 bg-neon-cyan/5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-white">AI Profit Optimizer</h3>
              <Zap className="text-neon-cyan neon-glow-cyan" />
            </div>
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-deep-green border border-neon-cyan/20">
                <p className="text-[10px] text-gray-500 uppercase mb-1">Recommended Sell Window</p>
                <p className="text-xl font-bold text-white">TOMORROW 08:00 - 10:00</p>
                <p className="text-xs text-neon-green mt-1">Expected +15% Peak</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Market Saturation</span>
                  <span className="text-white">Low</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-green w-1/4" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Demand Forecast</span>
                  <span className="text-white">High</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan w-3/4" />
                </div>
              </div>
            </div>
          </div>
          <button className="w-full py-4 mt-8 bg-neon-cyan text-deep-green font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-neon-cyan/80 transition-all">
            <Calculator size={18} />
            Generate Sales Report
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
