"use client";

import React from "react";
import { GlassCard } from "@/components/GlassCard";
import { 
  Droplets, 
  Thermometer, 
  Zap, 
  Wind, 
  Sun,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { motion } from "framer-motion";

const SENSORS = [
  { id: "S-101", name: "Soil Moisture", value: "42.8", unit: "%", status: "online", icon: Droplets, color: "text-neon-cyan" },
  { id: "S-102", name: "NPK (Nitrogen)", value: "18.5", unit: "mg/kg", status: "online", icon: Zap, color: "text-neon-green" },
  { id: "S-103", name: "NPK (Phosphorus)", value: "24.2", unit: "mg/kg", status: "online", icon: Zap, color: "text-neon-yellow" },
  { id: "S-104", name: "NPK (Potassium)", value: "31.0", unit: "mg/kg", status: "online", icon: Zap, color: "text-orange-400" },
  { id: "S-105", name: "Ambient Temp", value: "24.5", unit: "°C", status: "online", icon: Thermometer, color: "text-red-400" },
  { id: "S-106", name: "Humidity", value: "82.0", unit: "%", status: "online", icon: Wind, color: "text-blue-400" },
  { id: "S-107", name: "UV Index", value: "4.2", unit: "index", status: "online", icon: Sun, color: "text-yellow-400" },
  { id: "S-108", name: "pH Sensor", value: "6.4", unit: "pH", status: "online", icon: ShieldCheck, color: "text-purple-400" },
];

export default function SensorsPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-white"
          >
            IoT Sensor <span className="text-neon-cyan neon-glow-cyan">Hub</span>
          </motion.h1>
          <p className="text-gray-400">Real-time telemetry from 24 active nodes.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 glass-morphism rounded-lg text-neon-green hover:bg-neon-green/10 transition-all">
          <RefreshCw size={18} className="animate-spin-slow" />
          <span className="text-sm font-medium">Syncing...</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SENSORS.map((sensor, i) => (
          <GlassCard key={sensor.id} delay={i * 0.05} className="group">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${sensor.color}`}>
                <sensor.icon size={24} />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-500">{sensor.id}</span>
                <div className="w-2 h-2 rounded-full bg-neon-green neon-glow" />
              </div>
            </div>
            
            <div className="space-y-1">
              <h3 className="text-gray-400 text-sm font-medium">{sensor.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">{sensor.value}</span>
                <span className="text-sm text-gray-500 font-medium">{sensor.unit}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5">
              <div className="flex justify-between text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                <span>Signal Strength</span>
                <span className="text-neon-green">Strong</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "92%" }}
                  transition={{ duration: 1, delay: i * 0.05 + 0.5 }}
                  className="h-full bg-neon-green shadow-[0_0_8px_rgba(0,255,136,0.5)]"
                />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="mt-8 border-neon-cyan/20">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">Mesh Network Status</h3>
            <p className="text-gray-400 text-sm">
              All 24 nodes are reporting healthy telemetry. The gateway is synchronized with Google Cloud IoT Core via low-latency MQTT.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-green">100%</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Uptime</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-cyan">24ms</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Latency</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <p className="text-2xl font-bold text-white">0.4%</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Packet Loss</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
