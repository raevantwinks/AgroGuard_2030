"use client";

import React, { useState, useRef, useEffect } from "react";
import { GlassCard } from "@/components/GlassCard";
import { 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  ChevronRight,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { chatWithAgroBot } from "../actions";

interface Message {
  role: "user" | "bot";
  content: string;
}

const SUGGESTED_PROMPTS = [
  "How to handle monsoon floods in Cameron Highlands?",
  "Best soil pH for strawberries in Lojing?",
  "Preventing diamondback moth in cabbage crops.",
  "Optimize NPK levels for organic tomatoes."
];

export default function AgroBotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "bot", 
      content: "Hello! I am the **AgroGuard Lead Agronomist**. How can I assist you with your farm management today?" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMsg = text.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    const result = await chatWithAgroBot(userMsg);
    
    if (result.success) {
      setMessages(prev => [...prev, { role: "bot", content: result.text || "" }]);
    } else {
      setMessages(prev => [...prev, { role: "bot", content: "I'm sorry, I encountered an error. Please try again." }]);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white flex items-center gap-3"
        >
          Smart <span className="text-neon-green neon-glow">AgroBot</span>
          <Sparkles className="text-neon-cyan w-6 h-6" />
        </motion.h1>
        <p className="text-gray-400">Advanced AI agricultural advisory system.</p>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Chat Interface */}
        <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden border-neon-green/10">
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin"
          >
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === "user" ? "bg-neon-cyan/20 text-neon-cyan" : "bg-neon-green/20 text-neon-green"
                    }`}>
                      {msg.role === "user" ? <User size={18} /> : <Bot size={18} />}
                    </div>
                    <div className={`p-4 rounded-2xl ${
                      msg.role === "user" 
                        ? "bg-neon-cyan/10 border border-neon-cyan/20 text-white" 
                        : "bg-white/5 border border-white/10 text-gray-200"
                    }`}>
                      <div className="prose prose-invert prose-sm max-w-none">
                        {msg.content.split('\n').map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-3 items-center text-neon-green">
                  <RefreshCw className="animate-spin w-4 h-4" />
                  <span className="text-xs font-mono tracking-widest uppercase">Agronomist is thinking...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-white/10 bg-white/5">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about farm conditions, pests, or soil..."
                className="w-full bg-deep-green border border-white/10 rounded-xl py-4 pl-6 pr-16 text-white focus:outline-none focus:border-neon-green/50 transition-all"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="absolute right-2 top-2 bottom-2 px-4 bg-neon-green text-deep-green rounded-lg hover:bg-neon-green/80 transition-colors disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </GlassCard>

        {/* Sidebar Help */}
        <div className="w-80 space-y-6 hidden lg:block">
          <GlassCard className="border-neon-cyan/20 bg-neon-cyan/5">
            <h3 className="text-sm font-bold text-neon-cyan uppercase tracking-widest mb-4">Suggested Prompts</h3>
            <div className="space-y-2">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300 hover:border-neon-cyan/50 hover:bg-neon-cyan/10 transition-all flex group"
                >
                  <span className="flex-1">{prompt}</span>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-3">Persona: Lead Agronomist</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Our AI is trained on specialized datasets for Malaysian high-altitude agriculture, soil chemistry, and tropical pest management.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
