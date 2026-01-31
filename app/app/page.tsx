"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Shield,
  Activity,
  Users,
  AlertTriangle,
  TrendingUp,
  Database,
  FileText,
  Search,
  Bell,
  ChevronRight,
  Plus,
  Filter,
  Download,
  Zap,
  Globe,
  Lock,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  LogOut,
} from "lucide-react";
import Logo from "@/components/Logo";

// Mock Data
const effectivenessData = [
  { month: "Jan", pfizer: 94, moderna: 93, jj: 72, novavax: 89 },
  { month: "Feb", pfizer: 93, moderna: 92, jj: 71, novavax: 88 },
  { month: "Mar", pfizer: 91, moderna: 91, jj: 70, novavax: 87 },
  { month: "Apr", pfizer: 88, moderna: 89, jj: 68, novavax: 85 },
  { month: "May", pfizer: 85, moderna: 86, jj: 65, novavax: 83 },
  { month: "Jun", pfizer: 82, moderna: 84, jj: 63, novavax: 81 },
  { month: "Jul", pfizer: 79, moderna: 81, jj: 60, novavax: 78 },
  { month: "Aug", pfizer: 76, moderna: 78, jj: 58, novavax: 76 },
];

const ageGroupData = [
  { age: "18-29", effectiveness: 92, population: 15000 },
  { age: "30-49", effectiveness: 89, population: 28000 },
  { age: "50-64", effectiveness: 84, population: 22000 },
  { age: "65-74", effectiveness: 78, population: 18000 },
  { age: "75+", effectiveness: 71, population: 12000 },
];

const signalData = [
  {
    id: 1,
    event: "Myocarditis",
    observed: 145,
    expected: 89,
    prr: 1.63,
    status: "investigating",
    severity: "high",
  },
  {
    id: 2,
    event: "Thrombocytopenia",
    observed: 67,
    expected: 52,
    prr: 1.29,
    status: "monitoring",
    severity: "medium",
  },
  {
    id: 3,
    event: "Bell's Palsy",
    observed: 34,
    expected: 31,
    prr: 1.1,
    status: "cleared",
    severity: "low",
  },
  {
    id: 4,
    event: "Anaphylaxis",
    observed: 23,
    expected: 18,
    prr: 1.28,
    status: "monitoring",
    severity: "medium",
  },
  {
    id: 5,
    event: "Guillain-Barré",
    observed: 12,
    expected: 8,
    prr: 1.5,
    status: "investigating",
    severity: "high",
  },
];

const studiesData = [
  {
    id: 1,
    name: "VE-2024-Q1-Booster",
    type: "Effectiveness",
    status: "completed",
    date: "2024-01-15",
    results: "87.3%",
  },
  {
    id: 2,
    name: "SAFETY-Myocarditis-18-29",
    type: "Safety",
    status: "in_progress",
    date: "2024-01-20",
    results: "Pending",
  },
  {
    id: 3,
    name: "COMP-mRNA-vs-Protein",
    type: "Comparative",
    status: "in_progress",
    date: "2024-01-22",
    results: "Pending",
  },
  {
    id: 4,
    name: "DUR-6month-Waning",
    type: "Durability",
    status: "draft",
    date: "2024-01-25",
    results: "—",
  },
];

const cohortCriteria = [
  { id: 1, type: "inclusion", text: "Age ≥ 18 years at index date", active: true },
  { id: 2, type: "inclusion", text: "Received BNT162b2 primary series", active: true },
  { id: 3, type: "inclusion", text: "≥ 365 days continuous enrollment prior", active: true },
  { id: 4, type: "exclusion", text: "Prior SARS-CoV-2 infection", active: true },
  { id: 5, type: "exclusion", text: "Immunocompromised status", active: false },
];

const regionData = [
  { name: "Northeast", value: 89, color: "#10B981" },
  { name: "Southeast", value: 84, color: "#3B82F6" },
  { name: "Midwest", value: 86, color: "#8B5CF6" },
  { name: "Southwest", value: 82, color: "#F59E0B" },
  { name: "West", value: 88, color: "#EC4899" },
];

type TabId = "dashboard" | "cohorts" | "studies" | "signals" | "analytics";

export default function VaxInsightApp() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [cohortSize] = useState(95420);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/login", { method: "DELETE" });
      router.push("/login");
    } catch {
      setIsLoggingOut(false);
    }
  };

  const tabs: { id: TabId; label: string; icon: typeof Activity }[] = [
    { id: "dashboard", label: "Dashboard", icon: Activity },
    { id: "cohorts", label: "Cohort Builder", icon: Users },
    { id: "studies", label: "Studies", icon: FileText },
    { id: "signals", label: "Signal Detection", icon: AlertTriangle },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute -bottom-20 right-1/3 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Top Navigation */}
      <nav className="relative z-10 border-b border-slate-800/50 backdrop-blur-xl bg-slate-950/80">
        <div className="px-6 py-4 flex items-center justify-between">
          <Logo size="md" showText={true} />

          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search studies, cohorts..."
                className="w-64 pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-800 rounded-lg text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 transition-all"
              />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-800">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-sm font-medium">
                AD
              </div>
              <span className="text-sm text-slate-300">Admin</span>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="p-2 rounded-lg hover:bg-slate-800/50 text-slate-400 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all relative ${
                activeTab === tab.id
                  ? "text-emerald-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 p-6">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Active Studies",
                  value: "24",
                  change: "+3",
                  trend: "up",
                  icon: FileText,
                  color: "emerald",
                },
                {
                  label: "Total Population",
                  value: "4.2M",
                  change: "+12%",
                  trend: "up",
                  icon: Users,
                  color: "blue",
                },
                {
                  label: "Avg. Effectiveness",
                  value: "84.7%",
                  change: "-2.1%",
                  trend: "down",
                  icon: Shield,
                  color: "violet",
                },
                {
                  label: "Safety Signals",
                  value: "5",
                  change: "+2",
                  trend: "up",
                  icon: AlertTriangle,
                  color: "amber",
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-5 transition-all duration-500 hover:border-slate-700 hover:shadow-lg"
                >
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 ${
                      stat.color === "emerald"
                        ? "bg-emerald-500/5"
                        : stat.color === "blue"
                        ? "bg-blue-500/5"
                        : stat.color === "violet"
                        ? "bg-violet-500/5"
                        : "bg-amber-500/5"
                    }`}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          stat.color === "emerald"
                            ? "bg-emerald-500/10"
                            : stat.color === "blue"
                            ? "bg-blue-500/10"
                            : stat.color === "violet"
                            ? "bg-violet-500/10"
                            : "bg-amber-500/10"
                        }`}
                      >
                        <stat.icon
                          className={`w-5 h-5 ${
                            stat.color === "emerald"
                              ? "text-emerald-400"
                              : stat.color === "blue"
                              ? "text-blue-400"
                              : stat.color === "violet"
                              ? "text-violet-400"
                              : "text-amber-400"
                          }`}
                        />
                      </div>
                      <div
                        className={`flex items-center gap-1 text-xs font-medium ${
                          stat.trend === "up" ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        {stat.change}
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Effectiveness Over Time */}
              <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Vaccine Effectiveness Over Time
                    </h3>
                    <p className="text-sm text-slate-500">
                      Prevention of symptomatic infection
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    {[
                      { label: "Pfizer", color: "#10B981" },
                      { label: "Moderna", color: "#3B82F6" },
                      { label: "J&J", color: "#F59E0B" },
                      { label: "Novavax", color: "#8B5CF6" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs text-slate-400">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={effectivenessData}>
                    <defs>
                      <linearGradient id="pfizer" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="moderna" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                    <YAxis
                      domain={[50, 100]}
                      stroke="#64748b"
                      fontSize={12}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #1e293b",
                        borderRadius: "12px",
                      }}
                      labelStyle={{ color: "#94a3b8" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="pfizer"
                      stroke="#10B981"
                      strokeWidth={2}
                      fill="url(#pfizer)"
                    />
                    <Area
                      type="monotone"
                      dataKey="moderna"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      fill="url(#moderna)"
                    />
                    <Line
                      type="monotone"
                      dataKey="jj"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="novavax"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Regional Effectiveness */}
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Regional Analysis
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Effectiveness by US region
                </p>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={regionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {regionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #1e293b",
                        borderRadius: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {regionData.map((region) => (
                    <div
                      key={region.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: region.color }}
                        />
                        <span className="text-slate-400">{region.name}</span>
                      </div>
                      <span className="font-medium text-white">{region.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Age Group Analysis */}
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Effectiveness by Age Group
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Stratified analysis with population sizes
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={ageGroupData} layout="vertical">
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#1e293b"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      stroke="#64748b"
                      fontSize={12}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <YAxis
                      dataKey="age"
                      type="category"
                      stroke="#64748b"
                      fontSize={12}
                      width={50}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #1e293b",
                        borderRadius: "12px",
                      }}
                      formatter={(value, name) => [
                        name === "effectiveness"
                          ? `${value}%`
                          : (value as number).toLocaleString(),
                        name === "effectiveness" ? "VE" : "Population",
                      ]}
                    />
                    <Bar
                      dataKey="effectiveness"
                      fill="url(#barGradient)"
                      radius={[0, 6, 6, 0]}
                    />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="100%" stopColor="#06B6D4" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Recent Studies */}
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Recent Studies</h3>
                    <p className="text-sm text-slate-500">Latest RWE analyses</p>
                  </div>
                  <button className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
                    View all <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {studiesData.map((study) => (
                    <div
                      key={study.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            study.status === "completed"
                              ? "bg-emerald-400"
                              : study.status === "in_progress"
                              ? "bg-blue-400 animate-pulse"
                              : "bg-slate-500"
                          }`}
                        />
                        <div>
                          <p className="text-sm font-medium text-white group-hover:text-emerald-400 transition-colors">
                            {study.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {study.type} • {study.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-white">{study.results}</p>
                        <p
                          className={`text-xs ${
                            study.status === "completed"
                              ? "text-emerald-400"
                              : study.status === "in_progress"
                              ? "text-blue-400"
                              : "text-slate-500"
                          }`}
                        >
                          {study.status === "completed"
                            ? "Completed"
                            : study.status === "in_progress"
                            ? "Running"
                            : "Draft"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "cohorts" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cohort Builder */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Cohort Definition
                    </h3>
                    <p className="text-sm text-slate-500">Build your study population</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors text-sm">
                      <Zap className="w-4 h-4" />
                      AI Suggest
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-colors text-sm font-medium">
                      <Plus className="w-4 h-4" />
                      Add Criteria
                    </button>
                  </div>
                </div>

                {/* Inclusion Criteria */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-emerald-400 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Inclusion Criteria
                  </h4>
                  <div className="space-y-2">
                    {cohortCriteria
                      .filter((c) => c.type === "inclusion")
                      .map((criteria) => (
                        <div
                          key={criteria.id}
                          className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                            criteria.active
                              ? "bg-emerald-500/5 border-emerald-500/30"
                              : "bg-slate-800/30 border-slate-700/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                                criteria.active
                                  ? "bg-emerald-500 border-emerald-500"
                                  : "border-slate-600"
                              }`}
                            >
                              {criteria.active && (
                                <CheckCircle className="w-3 h-3 text-white" />
                              )}
                            </div>
                            <span className="text-sm text-white">{criteria.text}</span>
                          </div>
                          <button className="text-slate-500 hover:text-red-400 transition-colors">
                            ×
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Exclusion Criteria */}
                <div>
                  <h4 className="text-sm font-medium text-red-400 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Exclusion Criteria
                  </h4>
                  <div className="space-y-2">
                    {cohortCriteria
                      .filter((c) => c.type === "exclusion")
                      .map((criteria) => (
                        <div
                          key={criteria.id}
                          className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                            criteria.active
                              ? "bg-red-500/5 border-red-500/30"
                              : "bg-slate-800/30 border-slate-700/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                                criteria.active
                                  ? "bg-red-500 border-red-500"
                                  : "border-slate-600"
                              }`}
                            >
                              {criteria.active && (
                                <CheckCircle className="w-3 h-3 text-white" />
                              )}
                            </div>
                            <span className="text-sm text-white">{criteria.text}</span>
                          </div>
                          <button className="text-slate-500 hover:text-red-400 transition-colors">
                            ×
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* AI Natural Language */}
              <div className="rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/5 border border-violet-500/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      AI Cohort Builder
                    </h3>
                    <p className="text-xs text-slate-400">
                      Describe your cohort in natural language
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <textarea
                    placeholder="e.g., Adults over 65 who received Pfizer vaccine, no prior COVID infection, with at least one comorbidity..."
                    className="w-full h-24 p-4 bg-slate-900/50 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 resize-none focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25"
                  />
                  <button className="absolute bottom-4 right-4 px-4 py-2 bg-violet-500 text-white rounded-lg text-sm font-medium hover:bg-violet-600 transition-colors">
                    Generate
                  </button>
                </div>
              </div>
            </div>

            {/* Cohort Summary */}
            <div className="space-y-6">
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-6">Cohort Summary</h3>

                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-4 border-emerald-500/30 mb-4">
                    <div>
                      <p className="text-3xl font-bold text-white">
                        {(cohortSize / 1000).toFixed(1)}K
                      </p>
                      <p className="text-xs text-slate-400">Patients</p>
                    </div>
                  </div>
                  <p className="text-sm text-emerald-400">
                    ✓ Meets minimum sample size
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Data Sources</span>
                    <span className="text-white font-medium">3 connected</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Date Range</span>
                    <span className="text-white font-medium">Jan 2023 - Dec 2024</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Mean Age</span>
                    <span className="text-white font-medium">52.3 years</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Female %</span>
                    <span className="text-white font-medium">54.2%</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-800">
                  <button className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
                    Create Study
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <h4 className="text-sm font-semibold text-white mb-4">
                  Connected Sources
                </h4>
                <div className="space-y-3">
                  {[
                    { name: "Epic EHR", records: "2.1M", status: "connected" },
                    { name: "Claims Data", records: "3.4M", status: "connected" },
                    { name: "Vaccine Registry", records: "1.8M", status: "connected" },
                  ].map((source, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30"
                    >
                      <div className="flex items-center gap-3">
                        <Database className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm text-white">{source.name}</span>
                      </div>
                      <span className="text-xs text-slate-400">{source.records}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "signals" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Safety Signal Detection
                </h2>
                <p className="text-slate-500">
                  Real-time pharmacovigilance monitoring
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors text-sm">
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Export Report
                </button>
              </div>
            </div>

            {/* Signal Alert Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-red-400">High Priority</span>
                  <span className="px-2 py-1 bg-red-500/20 rounded text-xs text-red-400">
                    2 signals
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">Investigating</p>
                <p className="text-sm text-slate-400">Requires immediate review</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-amber-400">
                    Medium Priority
                  </span>
                  <span className="px-2 py-1 bg-amber-500/20 rounded text-xs text-amber-400">
                    2 signals
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">Monitoring</p>
                <p className="text-sm text-slate-400">Under active surveillance</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-emerald-400">Resolved</span>
                  <span className="px-2 py-1 bg-emerald-500/20 rounded text-xs text-emerald-400">
                    1 signal
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">Cleared</p>
                <p className="text-sm text-slate-400">No action required</p>
              </div>
            </div>

            {/* Signal Table */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 overflow-hidden">
              <div className="p-6 border-b border-slate-800">
                <h3 className="text-lg font-semibold text-white">Active Signals</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-slate-500 border-b border-slate-800">
                      <th className="px-6 py-4 font-medium">Adverse Event</th>
                      <th className="px-6 py-4 font-medium">Observed</th>
                      <th className="px-6 py-4 font-medium">Expected</th>
                      <th className="px-6 py-4 font-medium">PRR</th>
                      <th className="px-6 py-4 font-medium">Severity</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {signalData.map((signal) => (
                      <tr
                        key={signal.id}
                        className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <span className="text-white font-medium">{signal.event}</span>
                        </td>
                        <td className="px-6 py-4 text-white">{signal.observed}</td>
                        <td className="px-6 py-4 text-slate-400">{signal.expected}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`font-medium ${
                              signal.prr >= 1.5
                                ? "text-red-400"
                                : signal.prr >= 1.2
                                ? "text-amber-400"
                                : "text-emerald-400"
                            }`}
                          >
                            {signal.prr.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              signal.severity === "high"
                                ? "bg-red-500/20 text-red-400"
                                : signal.severity === "medium"
                                ? "bg-amber-500/20 text-amber-400"
                                : "bg-emerald-500/20 text-emerald-400"
                            }`}
                          >
                            {signal.severity}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              signal.status === "investigating"
                                ? "bg-red-500/20 text-red-400"
                                : signal.status === "monitoring"
                                ? "bg-amber-500/20 text-amber-400"
                                : "bg-emerald-500/20 text-emerald-400"
                            }`}
                          >
                            {signal.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
                            View Details <ChevronRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "studies" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Studies</h2>
                <p className="text-slate-500">Manage your RWE studies</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity">
                <Plus className="w-5 h-5" />
                New Study
              </button>
            </div>

            {/* Study Templates */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  name: "Vaccine Effectiveness",
                  icon: Shield,
                  color: "emerald",
                  desc: "Measure real-world VE",
                },
                {
                  name: "Safety Analysis",
                  icon: AlertTriangle,
                  color: "red",
                  desc: "Detect adverse events",
                },
                {
                  name: "Durability Study",
                  icon: Clock,
                  color: "blue",
                  desc: "Waning immunity analysis",
                },
                {
                  name: "Comparative",
                  icon: Layers,
                  color: "violet",
                  desc: "Head-to-head comparison",
                },
              ].map((template, i) => (
                <button
                  key={i}
                  className={`p-5 rounded-xl text-left transition-all group border ${
                    template.color === "emerald"
                      ? "bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/40"
                      : template.color === "red"
                      ? "bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20 hover:border-red-500/40"
                      : template.color === "blue"
                      ? "bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20 hover:border-blue-500/40"
                      : "bg-gradient-to-br from-violet-500/10 to-violet-500/5 border-violet-500/20 hover:border-violet-500/40"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${
                      template.color === "emerald"
                        ? "bg-emerald-500/20"
                        : template.color === "red"
                        ? "bg-red-500/20"
                        : template.color === "blue"
                        ? "bg-blue-500/20"
                        : "bg-violet-500/20"
                    }`}
                  >
                    <template.icon
                      className={`w-5 h-5 ${
                        template.color === "emerald"
                          ? "text-emerald-400"
                          : template.color === "red"
                          ? "text-red-400"
                          : template.color === "blue"
                          ? "text-blue-400"
                          : "text-violet-400"
                      }`}
                    />
                  </div>
                  <p className="text-sm font-medium text-white mb-1">{template.name}</p>
                  <p className="text-xs text-slate-500">{template.desc}</p>
                </button>
              ))}
            </div>

            {/* Active Studies */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Active Studies</h3>
              <div className="space-y-4">
                {studiesData.map((study) => (
                  <div
                    key={study.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          study.type === "Effectiveness"
                            ? "bg-emerald-500/20"
                            : study.type === "Safety"
                            ? "bg-red-500/20"
                            : study.type === "Comparative"
                            ? "bg-violet-500/20"
                            : "bg-blue-500/20"
                        }`}
                      >
                        {study.type === "Effectiveness" ? (
                          <Shield className="w-5 h-5 text-emerald-400" />
                        ) : study.type === "Safety" ? (
                          <AlertTriangle className="w-5 h-5 text-red-400" />
                        ) : study.type === "Comparative" ? (
                          <Layers className="w-5 h-5 text-violet-400" />
                        ) : (
                          <Clock className="w-5 h-5 text-blue-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white group-hover:text-emerald-400 transition-colors">
                          {study.name}
                        </p>
                        <p className="text-sm text-slate-500">
                          {study.type} • Created {study.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-medium text-white">{study.results}</p>
                        <p
                          className={`text-sm ${
                            study.status === "completed"
                              ? "text-emerald-400"
                              : study.status === "in_progress"
                              ? "text-blue-400"
                              : "text-slate-500"
                          }`}
                        >
                          {study.status === "completed"
                            ? "✓ Completed"
                            : study.status === "in_progress"
                            ? "● Running"
                            : "○ Draft"}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Advanced Analytics</h2>
                <p className="text-slate-500">
                  Statistical analysis and causal inference
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Analysis Methods */}
              <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-6">
                  Select Analysis Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      name: "Kaplan-Meier",
                      desc: "Survival analysis with censoring",
                      selected: true,
                    },
                    {
                      name: "Cox Regression",
                      desc: "Hazard ratios with covariates",
                      selected: false,
                    },
                    {
                      name: "Propensity Score Matching",
                      desc: "Reduce confounding bias",
                      selected: false,
                    },
                    {
                      name: "IPTW",
                      desc: "Inverse probability weighting",
                      selected: false,
                    },
                    {
                      name: "Target Trial Emulation",
                      desc: "Causal inference framework",
                      selected: false,
                    },
                    {
                      name: "Negative Control",
                      desc: "Bias detection method",
                      selected: false,
                    },
                  ].map((method, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        method.selected
                          ? "bg-emerald-500/10 border-emerald-500/50"
                          : "bg-slate-800/30 border-slate-700/50 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-white">{method.name}</p>
                        {method.selected && (
                          <CheckCircle className="w-5 h-5 text-emerald-400" />
                        )}
                      </div>
                      <p className="text-sm text-slate-500">{method.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="space-y-4">
                <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/20 p-6">
                  <p className="text-sm text-slate-400 mb-2">Latest Result</p>
                  <p className="text-4xl font-bold text-white mb-1">87.3%</p>
                  <p className="text-sm text-emerald-400">Vaccine Effectiveness</p>
                  <p className="text-xs text-slate-500 mt-2">95% CI: 84.2% - 90.4%</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/50 p-6">
                  <p className="text-sm text-slate-400 mb-4">Output Formats</p>
                  <div className="space-y-2">
                    {[
                      "FDA CBER Report",
                      "STROBE Checklist",
                      "Forest Plot",
                      "Raw Data Export",
                    ].map((format, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors"
                      >
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-white">{format}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 px-6 py-4 mt-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500 gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              HIPAA Compliant
            </span>
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              SOC 2 Type II
            </span>
          </div>
          <span>© {new Date().getFullYear()} VaxInsight Inc. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
