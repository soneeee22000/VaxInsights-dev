"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Lock, Globe, Shield, Mail, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    Product: [
      { label: "Features", href: "#features" },
      { label: "Modules", href: "#modules" },
      { label: "Pricing", href: "#pricing" },
      { label: "Roadmap", href: "#" },
    ],
    Company: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
    ],
    Resources: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Case Studies", href: "#" },
      { label: "Webinars", href: "#" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Security", href: "#" },
      { label: "Compliance", href: "#" },
    ],
  };

  return (
    <footer className="relative border-t border-white/5 bg-slate-950">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <Logo size="md" showText={true} />
            <p className="mt-6 text-sm text-slate-500 max-w-xs leading-relaxed font-medium">
              The world's most advanced AI platform for real-world vaccine evidence. 
              Transforming fragmented healthcare data into regulatory-ready insight.
            </p>

            {/* Compliance badges */}
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-white/5">
                <Lock className="w-3 h-3" />
                HIPAA
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-white/5">
                <Shield className="w-3 h-3" />
                SOC 2
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-white/5">
                <Globe className="w-3 h-3" />
                GDPR
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-slate-500 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
            © {new Date().getFullYear()} VaxInsight Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link
              href="#"
              className="text-xs font-bold text-slate-600 hover:text-slate-300 uppercase tracking-widest transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-xs font-bold text-slate-600 hover:text-slate-300 uppercase tracking-widest transition-colors"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="text-xs font-bold text-slate-600 hover:text-slate-300 uppercase tracking-widest transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
