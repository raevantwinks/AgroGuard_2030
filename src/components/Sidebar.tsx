"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Activity, 
  Radar, 
  TrendingUp, 
  Leaf 
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "AgroBot", href: "/bot", icon: MessageSquare },
  { name: "Sensors", href: "/sensors", icon: Activity },
  { name: "Radar", href: "/radar", icon: Radar },
  { name: "Market", href: "/market", icon: TrendingUp },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-morphism border-r border-neon-green/20 z-50 flex flex-col p-4">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="p-2 bg-neon-green/10 rounded-lg">
          <Leaf className="w-8 h-8 text-neon-green neon-glow" />
        </div>
        <span className="text-xl font-bold tracking-tight text-gradient">AGROGUARD</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 5 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-neon-green/10 text-neon-green border border-neon-green/30" 
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "neon-glow" : ""}`} />
                <span className="font-medium">{item.name}</span>
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-green neon-glow"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4 glass-morphism rounded-xl border-neon-green/10 bg-neon-green/5">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Enterprise Status</p>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse neon-glow" />
          <span className="text-sm font-medium text-neon-green">System Online</span>
        </div>
      </div>
    </aside>
  );
};
