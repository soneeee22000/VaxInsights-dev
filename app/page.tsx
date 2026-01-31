"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Lock,
  Play,
  CheckCircle,
  BarChart3,
  Database,
  Users,
  Search,
  FileCheck,
  Cpu,
  Sparkles,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500/30">
      <Navbar variant="landing" />

      {/* Hero Section - The "Popping" Entry */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-violet-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "4s" }} />
          
          {/* Subtle Grid with Radial Mask */}
          <div 
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(circle at center, black, transparent 80%)"
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-emerald-400 text-xs font-bold tracking-wider uppercase mb-8 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5" />
              Next-Gen Real-World Evidence
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter">
              <span className="block text-white">VACCINE</span>
              <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                INTELLIGENCE.
              </span>
            </h1>

            <p className="text-xl text-slate-400 max-w-xl mb-10 leading-relaxed font-medium">
              The world's most advanced AI platform for real-world vaccine evidence. 
              Transform years of clinical research into <span className="text-white font-bold">days of actionable insight</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/login"
                className="group relative w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-950 text-lg font-bold rounded-full hover:scale-105 transition-all duration-300"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white/5 text-white text-lg font-bold rounded-full border border-white/10 hover:bg-white/10 transition-all">
                <Play className="w-5 h-5 fill-current" />
                Watch Demo
              </button>
            </div>

            {/* Social Proof / Trust */}
            <div className="mt-16 pt-8 border-t border-white/5">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Trusted by global leaders</p>
              <div className="flex flex-wrap items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Placeholder for logos */}
                <div className="h-6 w-24 bg-slate-700 rounded-md" />
                <div className="h-6 w-20 bg-slate-700 rounded-md" />
                <div className="h-6 w-28 bg-slate-700 rounded-md" />
                <div className="h-6 w-24 bg-slate-700 rounded-md" />
              </div>
            </div>
          </div>

          {/* Hero Visual - Floating Dashboard Card */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-[2rem] blur-2xl animate-pulse" />
            <div className="relative bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-4 shadow-2xl animate-float">
              {/* Mock UI Elements */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white leading-none">Effectiveness Analysis</h4>
                      <p className="text-xs text-slate-500 mt-1">Real-time Population Study</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Live Signal</div>
                </div>

                <div className="space-y-6">
                  <div className="h-32 flex items-end gap-2 px-2">
                    {[40, 70, 45, 90, 65, 80, 55, 95, 75].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-emerald-500 to-cyan-400 rounded-t-lg transition-all duration-1000" 
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-xs text-slate-500 font-bold uppercase mb-1">Confidence</p>
                      <p className="text-2xl font-black text-white">99.2%</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-xs text-slate-500 font-bold uppercase mb-1">N-Size</p>
                      <p className="text-2xl font-black text-white">4.2M</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Accessory Elements */}
            <div className="absolute -top-6 -right-6 p-4 bg-slate-800/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl animate-float" style={{ animationDelay: "1s" }}>
              <ShieldCheck className="w-8 h-8 text-cyan-400" />
            </div>
            <div className="absolute -bottom-10 -left-10 p-6 bg-slate-800/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl animate-float" style={{ animationDelay: "2s" }}>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-sm font-bold text-white">AI Processing...</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition - Problem/Solution */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              Evidence Generation is <span className="text-red-500">Broken</span>.
              <br />
              We fixed it with <span className="text-emerald-400">AI</span>.
            </h2>
            <p className="text-xl text-slate-400">
              Traditional real-world evidence takes 12-18 months. VaxInsight delivers 
              regulatory-grade results in under 72 hours.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Database,
                title: "Unified Data Fabric",
                description: "Connect disparate EHR, claims, and lab data instantly with AI-powered OMOP mapping.",
                color: "emerald"
              },
              {
                icon: Cpu,
                title: "Autonomous Analytics",
                description: "Our proprietary LLMs build cohorts and run complex causal inference models automatically.",
                color: "cyan"
              },
              {
                icon: FileCheck,
                title: "Regulatory Ready",
                description: "Automated STROBE/RECORD reporting that meets FDA and EMA submission standards.",
                color: "violet"
              }
            ].map((item, i) => (
              <div key={i} className="group p-8 rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all duration-500">
                <div className={`w-14 h-14 rounded-2xl bg-${item.color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-7 h-7 text-${item.color}-400`} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlight - The "Vibrant" Section */}
      <section className="py-32 bg-white text-slate-950 rounded-[3rem] md:rounded-[5rem] mx-4 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 -skew-x-12 translate-x-1/4" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold tracking-wider uppercase mb-8">
                The Platform
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter leading-none">
                A Command Center for <span className="text-emerald-500">Public Health</span>.
              </h2>
              
              <div className="space-y-8">
                {[
                  { title: "Visual Cohort Builder", desc: "Drag-and-drop interface for defining complex patient populations without SQL." },
                  { title: "Signal Detection Engine", desc: "Continuous monitoring for safety signals using advanced O/E and SCCS methods." },
                  { title: "Global Collaboration", desc: "Securely share insights across teams and agencies with federated query support." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-slate-950 text-white text-lg font-bold rounded-full hover:scale-105 transition-all duration-300"
                >
                  Explore All Modules
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-slate-950 rounded-[3rem] p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent" />
                <div className="relative h-full flex flex-col justify-center items-center text-center">
                  <div className="w-32 h-32 rounded-full bg-emerald-500/20 flex items-center justify-center mb-8 animate-pulse">
                    <Zap className="w-16 h-16 text-emerald-400" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4">10x Faster</h3>
                  <p className="text-slate-400 max-w-xs">Our users report a 90% reduction in study timeline from data to draft.</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-400/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Social Proof */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Data Points", value: "500M+" },
              { label: "Study Templates", value: "1,200+" },
              { label: "Accuracy Rate", value: "99.9%" },
              { label: "Time Saved", value: "15k hrs" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-5xl md:text-6xl font-black text-white mb-2">{stat.value}</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - The Final Push */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="mb-12 inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-emerald-500 shadow-2xl shadow-emerald-500/40">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
            READY TO LEAD THE <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">EVIDENCE REVOLUTION?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-medium">
            Join the world's leading pharma companies and public health agencies 
            already using VaxInsight to protect global health.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="group w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-5 bg-white text-slate-950 text-xl font-black rounded-full hover:scale-105 transition-all duration-300"
            >
              Start Free Trial
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 text-white text-xl font-black hover:text-emerald-400 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
