"use client";

import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 56, text: "text-2xl" },
  xl: { icon: 80, text: "text-4xl" },
};

export default function Logo({
  size = "md",
  showText = true,
  className = "",
}: LogoProps) {
  const { icon, text } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Icon - Shield with DNA helix and pulse */}
      <div className="relative">
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Gradient definitions */}
          <defs>
            <linearGradient
              id="shieldGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient
              id="helixGradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Shield background */}
          <path
            d="M40 4L12 16V36C12 54.5 24.2 71.3 40 76C55.8 71.3 68 54.5 68 36V16L40 4Z"
            fill="url(#shieldGradient)"
            className="drop-shadow-xl"
          />

          {/* Inner shield highlight */}
          <path
            d="M40 10L18 20V36C18 51.5 28.5 66 40 70C51.5 66 62 51.5 62 36V20L40 10Z"
            fill="none"
            stroke="white"
            strokeOpacity="0.2"
            strokeWidth="1"
          />

          {/* DNA Helix - left strand */}
          <path
            d="M32 24C32 24 28 30 28 36C28 42 32 48 32 48"
            stroke="url(#helixGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            filter="url(#glow)"
          />

          {/* DNA Helix - right strand */}
          <path
            d="M48 24C48 24 52 30 52 36C52 42 48 48 48 48"
            stroke="url(#helixGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            filter="url(#glow)"
          />

          {/* DNA connecting bars */}
          <line
            x1="33"
            y1="28"
            x2="47"
            y2="28"
            stroke="white"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="30"
            y1="36"
            x2="50"
            y2="36"
            stroke="white"
            strokeOpacity="0.8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="33"
            y1="44"
            x2="47"
            y2="44"
            stroke="white"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Pulse/heartbeat line overlay */}
          <path
            d="M22 54L28 54L32 50L36 58L40 46L44 58L48 50L52 54L58 54"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter="url(#glow)"
          />

          {/* Small data points */}
          <circle cx="28" cy="28" r="2" fill="white" fillOpacity="0.6" />
          <circle cx="52" cy="28" r="2" fill="white" fillOpacity="0.6" />
          <circle cx="28" cy="44" r="2" fill="white" fillOpacity="0.6" />
          <circle cx="52" cy="44" r="2" fill="white" fillOpacity="0.6" />
        </svg>

        {/* Animated pulse ring */}
        <div className="absolute -top-1 -right-1 w-3 h-3">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
        </div>
      </div>

      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <span
            className={`${text} font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent leading-tight`}
          >
            VaxInsight
          </span>
          {size !== "sm" && (
            <span className="text-xs text-slate-500 tracking-wide">
              Real-World Evidence Platform
            </span>
          )}
        </div>
      )}
    </div>
  );
}
