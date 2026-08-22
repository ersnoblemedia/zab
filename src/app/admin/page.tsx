"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowLeft,
  BookOpen,
  Users,
  BarChart3,
  Bot,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Zap,
  Mic,
  Volume2,
  TrendingUp,
  Layers,
  Edit3,
  Trash2,
  Eye,
  Settings2,
  Flame,
  X,
  FileCheck,
  Bell,
  Award,
  Filter,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SparkAdminItem {
  id: string;
  title: string;
  yorubaPhrase: string;
  category: string;
  duration: string;
  sparksCount: number;
  xpReward: number;
  status: "published" | "draft" | "coming_soon";
  completions: number;
  avgAccuracy: number;
}

interface StudentMetric {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  streak: number;
  toneAccuracy: number;
  lastActive: string;
  cohort: string;
  flaggedNeedHelp?: boolean;
}

export default function AdminPortalPage() {
  const [activeTab, setActiveTab] = useState<"curriculum" | "students" | "speech_ai" | "announcements">("curriculum");
  const [role, setRole] = useState<"Lead Instructor" | "Curriculum Admin" | "Linguist">("Lead Instructor");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  
  // Curriculum Sparks state
  const [sparksList, setSparksList] = useState<SparkAdminItem[]>([
    {
      id: "say-hello",
      title: "Say Hello",
      yorubaPhrase: "Ẹ n lẹ́ o",
      category: "Greetings",
      duration: "10 min",
      sparksCount: 3,
      xpReward: 30,
      status: "published",
      completions: 4892,
      avgAccuracy: 92.4,
    },
    {
      id: "show-you-care",
      title: "Show You Care",
      yorubaPhrase: "Ẹ kú àbọ̀",
      category: "Culture",
      duration: "10 min",
      sparksCount: 6,
      xpReward: 60,
      status: "published",
      completions: 3410,
      avgAccuracy: 89.1,
    },
    {
      id: "family-kinship",
      title: "Family & Kinship",
      yorubaPhrase: "Ẹbí àti Ìbátan",
      category: "Kinship",
      duration: "12 min",
      sparksCount: 5,
      xpReward: 50,
      status: "published",
      completions: 2980,
      avgAccuracy: 86.8,
    },
    {
      id: "market-bargaining",
      title: "Market Bargaining",
      yorubaPhrase: "Èlò ni eléyìí?",
      category: "Commerce",
      duration: "15 min",
      sparksCount: 8,
      xpReward: 80,
      status: "coming_soon",
      completions: 0,
      avgAccuracy: 0,
    },
    {
      id: "yoruba-proverbs-101",
      title: "Òwe: Yoruba Wisdom",
      yorubaPhrase: "Àgbájọ ọwọ́ la fi ń sọ̀yà",
      category: "Proverbs",
      duration: "18 min",
      sparksCount: 10,
      xpReward: 100,
      status: "coming_soon",
      completions: 0,
      avgAccuracy: 0,
    },
    {
      id: "tonal-do-re-mi",
      title: "Tonal Ear Training",
      yorubaPhrase: "Dò - Re - Mi Fún Gbogbo Ọ̀rọ̀",
      category: "Phonetics",
      duration: "8 min",
      sparksCount: 4,
      xpReward: 40,
      status: "draft",
      completions: 0,
      avgAccuracy: 0,
    },
  ]);

  // Students state
  const [students, setStudents] = useState<StudentMetric[]>([
    {
      id: "stu-1",
      name: "Tèmítọ́pẹ́ Adéolá",
      email: "temi.adeola@example.com",
      level: 12,
      xp: 2840,
      streak: 18,
      toneAccuracy: 94.2,
      lastActive: "12 mins ago",
      cohort: "Diaspora Beginner Cohort A",
    },
    {
      id: "stu-2",
      name: "Káyọ̀dé Balógun",
      email: "kayode.b@example.com",
      level: 9,
      xp: 1950,
      streak: 9,
      toneAccuracy: 88.0,
      lastActive: "1 hour ago",
      cohort: "Intensive Tone Drill Group",
    },
    {
      id: "stu-3",
      name: "Chiamaka Okonkwo",
      email: "chia.o@example.com",
      level: 4,
      xp: 620,
      streak: 3,
      toneAccuracy: 64.5,
      lastActive: "3 hours ago",
      cohort: "Diaspora Beginner Cohort B",
      flaggedNeedHelp: true,
    },
    {
      id: "stu-4",
      name: "Foláṣadé Ọláwálé",
      email: "folasade.o@example.com",
      level: 15,
      xp: 3980,
      streak: 27,
      toneAccuracy: 97.6,
      lastActive: "Just now",
      cohort: "Mastery & Proverbs Guild",
    },
    {
      id: "stu-5",
      name: "Marcus Davies",
      email: "marcus.d@example.com",
      level: 5,
      xp: 890,
      streak: 4,
      toneAccuracy: 71.0,
      lastActive: "Yesterday",
      cohort: "Heritage Learners Winter '26",
      flaggedNeedHelp: true,
    },
  ]);

  // Modal for new Spark
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newPhrase, setNewPhrase] = useState("");
  const [newCategory, setNewCategory] = useState("Greetings");
  const [newDuration, setNewDuration] = useState("10 min");
  const [newSparks, setNewSparks] = useState("4");
  const [newXp, setNewXp] = useState("40");
  const [newStatus, setNewStatus] = useState<"published" | "draft" | "coming_soon">("draft");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateSpark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPhrase) return;

    const newSpark: SparkAdminItem = {
      id: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newTitle,
      yorubaPhrase: newPhrase,
      category: newCategory,
      duration: newDuration,
      sparksCount: parseInt(newSparks, 10) || 4,
      xpReward: parseInt(newXp, 10) || 40,
      status: newStatus,
      completions: 0,
      avgAccuracy: 0,
    };

    setSparksList((prev) => [newSpark, ...prev]);
    setIsAddModalOpen(false);
    setNewTitle("");
    setNewPhrase("");
    showToast(`Successfully created Spark "${newTitle}"!`);
  };

  const toggleSparkStatus = (id: string) => {
    setSparksList((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextStatus =
            s.status === "published"
              ? "coming_soon"
              : s.status === "coming_soon"
              ? "draft"
              : "published";
          return { ...s, status: nextStatus };
        }
        return s;
      })
    );
    showToast("Updated spark publication status.");
  };

  const deleteSpark = (id: string) => {
    setSparksList((prev) => prev.filter((s) => s.id !== id));
    showToast("Spark removed from curriculum.");
  };

  const grantStudentBonusXP = (studentId: string, name: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, xp: s.xp + 100, flaggedNeedHelp: false } : s))
    );
    showToast(`Sent +100 XP Boost & Encouragement note to ${name}!`);
  };

  const filteredSparks = sparksList.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.yorubaPhrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedFilter === "all") return matchesSearch;
    return matchesSearch && s.status === selectedFilter;
  });

  return (
    <div className="min-h-screen bg-texture-black text-white pt-24 pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* TOAST NOTIFICATION */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-6 right-6 z-50 bg-[#FACC15] text-[#0A162B] px-5 py-3 rounded-2xl font-black text-xs shadow-2xl flex items-center gap-2 border border-white/30"
            >
              <CheckCircle2 size={16} />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TOP BAR / BREADCRUMB */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center gap-2 text-xs font-black transition-all active:scale-95"
            >
              <ArrowLeft size={16} />
              <span>Dashboard</span>
            </Link>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-black uppercase tracking-wider border border-rose-500/30 flex items-center gap-1.5">
                  <ShieldCheck size={13} />
                  Instructor & Curriculum Control
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                Yorùbá Academic & AI Portal
              </h1>
            </div>
          </div>

          {/* ROLE SWITCHER */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-900 border border-white/15 rounded-2xl p-1 text-xs font-bold">
              {(["Lead Instructor", "Curriculum Admin", "Linguist"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    role === r
                      ? "bg-[#FACC15] text-[#0A162B] font-black shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Active Students</span>
              <Users size={18} className="text-sky-400" />
            </div>
            <div className="text-3xl font-black text-white">14,820</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold mt-2">
              <TrendingUp size={14} />
              <span>+14.6% this semester</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Pàrà Tone Accuracy</span>
              <Mic size={18} className="text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-white">89.4%</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold mt-2">
              <TrendingUp size={14} />
              <span>+3.8% pitch fidelity</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Sparks Completed</span>
              <Zap size={18} className="text-amber-400" />
            </div>
            <div className="text-3xl font-black text-white">128,450</div>
            <div className="text-xs text-slate-400 font-medium mt-2">6 Active Modules</div>
          </div>

          <div className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Ọ̀rẹ́ AI Queries</span>
              <Bot size={18} className="text-purple-400" />
            </div>
            <div className="text-3xl font-black text-white">42,910</div>
            <div className="text-xs text-purple-300 font-medium mt-2">Live AI Yoruba Conversations</div>
          </div>
        </div>

        {/* TABS CONTROLLER */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-2">
          <button
            onClick={() => setActiveTab("curriculum")}
            className={`px-5 py-2.5 rounded-2xl font-black text-xs flex items-center gap-2 transition-all ${
              activeTab === "curriculum"
                ? "bg-[#FACC15] text-[#0A162B] shadow-md"
                : "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <BookOpen size={16} />
            <span>Curriculum & Sparks ({sparksList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("students")}
            className={`px-5 py-2.5 rounded-2xl font-black text-xs flex items-center gap-2 transition-all ${
              activeTab === "students"
                ? "bg-[#FACC15] text-[#0A162B] shadow-md"
                : "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <Users size={16} />
            <span>Student Performance ({students.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("speech_ai")}
            className={`px-5 py-2.5 rounded-2xl font-black text-xs flex items-center gap-2 transition-all ${
              activeTab === "speech_ai"
                ? "bg-[#FACC15] text-[#0A162B] shadow-md"
                : "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <Mic size={16} />
            <span>Tone AI & Speech Telemetry</span>
          </button>

          <button
            onClick={() => setActiveTab("announcements")}
            className={`px-5 py-2.5 rounded-2xl font-black text-xs flex items-center gap-2 transition-all ${
              activeTab === "announcements"
                ? "bg-[#FACC15] text-[#0A162B] shadow-md"
                : "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <Bell size={16} />
            <span>Classroom Broadcasts</span>
          </button>
        </div>

        {/* TAB 1: CURRICULUM & SPARKS */}
        {activeTab === "curriculum" && (
          <div className="space-y-6">
            {/* ACTION BAR */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search spark lessons, phrases..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900 border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div className="flex items-center bg-slate-900 border border-white/15 rounded-2xl p-1 text-xs">
                  <Filter size={14} className="text-slate-400 ml-2 mr-1" />
                  {["all", "published", "coming_soon", "draft"].map((f) => (
                    <button
                      key={f}
                      onClick={() => setSelectedFilter(f)}
                      className={`px-2.5 py-1 rounded-xl capitalize font-bold text-[11px] transition-all ${
                        selectedFilter === f
                          ? "bg-white/20 text-white font-black"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {f.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsAddModalOpen(true)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg hover:brightness-105 active:scale-95 transition-all"
              >
                <Plus size={16} />
                <span>Add Yorùbá Spark</span>
              </button>
            </div>

            {/* CURRICULUM TABLE / LIST */}
            <div className="overflow-x-auto rounded-3xl border border-white/15 bg-slate-900/80 shadow-2xl">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="py-4 px-5">Spark Lesson</th>
                    <th className="py-4 px-4">Yorùbá Phrase</th>
                    <th className="py-4 px-4">Category</th>
                    <th className="py-4 px-4">Duration & Sparks</th>
                    <th className="py-4 px-4">Completions</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredSparks.map((spark) => (
                    <tr key={spark.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-5 font-extrabold text-white">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                            <Zap size={15} />
                          </div>
                          <div>
                            <div className="font-black text-sm text-white">{spark.title}</div>
                            <div className="text-[10px] text-slate-400 font-mono">/journey/{spark.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-bold text-amber-300 text-sm">
                        {spark.yorubaPhrase}
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 rounded-xl bg-white/10 border border-white/10 text-[11px] font-bold text-slate-300">
                          {spark.category}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-slate-200 font-bold">{spark.duration}</div>
                        <div className="text-[11px] text-amber-400 font-semibold">{spark.sparksCount} sparks • {spark.xpReward} XP</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-extrabold text-white">{spark.completions.toLocaleString()}</div>
                        {spark.avgAccuracy > 0 && (
                          <div className="text-[11px] text-emerald-400 font-semibold">{spark.avgAccuracy}% tone score</div>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => toggleSparkStatus(spark.id)}
                          className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border transition-all ${
                            spark.status === "published"
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                              : spark.status === "coming_soon"
                              ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                              : "bg-slate-700/50 text-slate-400 border-slate-600"
                          }`}
                        >
                          {spark.status.replace("_", " ")}
                        </button>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/journey/${spark.id}`}
                            title="Preview Spark"
                            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
                          >
                            <Eye size={14} />
                          </Link>
                          <button
                            onClick={() => deleteSpark(spark.id)}
                            title="Delete Spark"
                            className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 transition-all"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: STUDENTS */}
        {activeTab === "students" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-white">Enrolled Yorùbá Students</h3>
                <p className="text-xs text-slate-400">Track pronunciation milestones, streaks, and intervene with struggling learners.</p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-white/15 bg-slate-900/80 shadow-2xl">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="py-4 px-5">Student</th>
                    <th className="py-4 px-4">Cohort</th>
                    <th className="py-4 px-4">Level & XP</th>
                    <th className="py-4 px-4">Streak</th>
                    <th className="py-4 px-4">Tonal Accuracy</th>
                    <th className="py-4 px-4">Last Active</th>
                    <th className="py-4 px-5 text-right">Intervention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {students.map((stu) => (
                    <tr key={stu.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-5 font-bold text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 text-[#0A162B] font-black flex items-center justify-center text-xs">
                            {stu.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-black text-sm text-white flex items-center gap-2">
                              {stu.name}
                              {stu.flaggedNeedHelp && (
                                <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[9px] font-black border border-rose-500/40">
                                  Tone Attention
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-400">{stu.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-300 font-medium">
                        {stu.cohort}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-extrabold text-white">Level {stu.level}</div>
                        <div className="text-[11px] text-amber-400 font-semibold">{stu.xp.toLocaleString()} XP</div>
                      </td>
                      <td className="py-4 px-4 font-bold text-amber-300">
                        <div className="flex items-center gap-1.5">
                          <Flame size={14} className="text-orange-400 fill-orange-400" />
                          <span>{stu.streak} Days</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className={`font-black ${stu.toneAccuracy < 75 ? "text-rose-400" : "text-emerald-400"}`}>
                          {stu.toneAccuracy}%
                        </div>
                        <div className="w-24 h-1.5 rounded-full bg-slate-800 mt-1 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${stu.toneAccuracy < 75 ? "bg-rose-500" : "bg-emerald-400"}`}
                            style={{ width: `${stu.toneAccuracy}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-400 font-medium">
                        {stu.lastActive}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => grantStudentBonusXP(stu.id, stu.name)}
                          className="px-3 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 font-black text-xs transition-all active:scale-95"
                        >
                          +100 XP Nudge
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SPEECH AI */}
        {activeTab === "speech_ai" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-white/15 space-y-6">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  <Mic size={20} className="text-amber-400" />
                  <span>Pàrà AI Speech & Tone Mark Diagnostics</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Telemetry from realtime pitch contour detection and tonal classification (Dò - Re - Mi).
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 text-center">
                  <div className="text-[11px] font-black text-slate-400 uppercase">Low Tone (À / Dò)</div>
                  <div className="text-2xl font-black text-sky-400 mt-1">84.2%</div>
                  <div className="text-[10px] text-slate-500 mt-1">Common flat pitch errors</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 text-center">
                  <div className="text-[11px] font-black text-slate-400 uppercase">Mid Tone (A / Re)</div>
                  <div className="text-2xl font-black text-amber-400 mt-1">93.8%</div>
                  <div className="text-[10px] text-slate-500 mt-1">Highest accuracy</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 text-center">
                  <div className="text-[11px] font-black text-slate-400 uppercase">High Tone (Á / Mi)</div>
                  <div className="text-2xl font-black text-emerald-400 mt-1">90.1%</div>
                  <div className="text-[10px] text-slate-500 mt-1">Rising inflection accurate</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-black text-slate-300 uppercase tracking-wider">
                  Top Confused Tone Minimal Pairs
                </div>
                <div className="divide-y divide-white/5 border border-white/10 rounded-2xl overflow-hidden bg-slate-950">
                  <div className="p-3.5 flex items-center justify-between">
                    <div>
                      <span className="font-black text-white text-sm">ọkọ (Husband)</span> vs{" "}
                      <span className="font-black text-amber-300 text-sm">ọkọ̀ (Car/Vehicle)</span> vs{" "}
                      <span className="font-black text-sky-300 text-sm">ọkọ́ (Hoe)</span>
                    </div>
                    <span className="text-[10px] font-bold text-rose-400 bg-rose-500/20 px-2 py-1 rounded-md">
                      34% error rate
                    </span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between">
                    <div>
                      <span className="font-black text-white text-sm">ìwé (Book)</span> vs{" "}
                      <span className="font-black text-amber-300 text-sm">iwe (Grit)</span>
                    </div>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-1 rounded-md">
                      18% error rate
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-white/15 space-y-4">
              <h4 className="text-base font-black text-white">Live AI Simulator</h4>
              <p className="text-xs text-slate-400">
                Simulate student speech input to verify phonetic confidence thresholds.
              </p>
              <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 space-y-3">
                <div className="text-xs font-bold text-slate-300">Target: Ẹ kú àárọ̀ o</div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => showToast("Test audio analyzed: 94% Pitch Confidence (Dò-Mi-Dò-Dò).")}
                    className="w-full py-2.5 rounded-xl bg-[#FACC15] text-[#0A162B] font-black text-xs flex items-center justify-center gap-2"
                  >
                    <Volume2 size={14} />
                    <span>Run Synthetic Test</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ANNOUNCEMENTS */}
        {activeTab === "announcements" && (
          <div className="max-w-2xl p-6 rounded-3xl bg-slate-900 border border-white/15 space-y-4">
            <h3 className="text-lg font-black text-white">Broadcast Announcement to Yorùbá Students</h3>
            <p className="text-xs text-slate-400">This message will appear in students&apos; notification feed and daily challenge banner.</p>
            <input
              type="text"
              placeholder="Announcement headline (e.g., Weekend Tone Practice Marathon!)"
              className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FACC15]"
            />
            <textarea
              rows={4}
              placeholder="Full message or special proverb bonus instructions..."
              className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FACC15]"
            />
            <button
              onClick={() => showToast("Broadcast message sent to all 14,820 active learners!")}
              className="w-full py-3 rounded-2xl bg-[#FACC15] text-[#0A162B] font-black text-xs shadow-lg active:scale-95 transition-all"
            >
              Send Live Broadcast
            </button>
          </div>
        )}
      </div>

      {/* CREATE NEW SPARK MODAL */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl bg-slate-900 border border-white/20 p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Plus size={18} className="text-amber-400" />
                  <span>Create New Yorùbá Spark</span>
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Close dialog"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateSpark} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Spark Title (English)</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., Ordering Food & Drinks"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    Yorùbá Phrase (With Tone Marks)
                  </label>
                  <input
                    type="text"
                    required
                    value={newPhrase}
                    onChange={(e) => setNewPhrase(e.target.value)}
                    placeholder="e.g., Mo fẹ́ ra oúnjẹ"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-amber-300 font-bold placeholder-slate-500 focus:outline-none focus:border-[#FACC15]"
                  />
                  {/* DIACRITIC HELPER BUTTONS */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {["à", "á", "è", "é", "ẹ", "ẹ́", "ẹ̀", "ì", "í", "ò", "ó", "ọ", "ọ́", "ọ̀", "ù", "ú", "ṣ"].map((char) => (
                      <button
                        type="button"
                        key={char}
                        onClick={() => setNewPhrase((prev) => prev + char)}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-bold text-[11px]"
                      >
                        {char}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-[#FACC15]"
                    >
                      <option value="Greetings">Greetings</option>
                      <option value="Culture">Culture</option>
                      <option value="Commerce">Commerce</option>
                      <option value="Kinship">Kinship</option>
                      <option value="Proverbs">Proverbs</option>
                      <option value="Phonetics">Phonetics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-[#FACC15]"
                    >
                      <option value="published">Published</option>
                      <option value="coming_soon">Coming Soon</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Duration</label>
                    <input
                      type="text"
                      value={newDuration}
                      onChange={(e) => setNewDuration(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Sparks Count</label>
                    <input
                      type="number"
                      value={newSparks}
                      onChange={(e) => setNewSparks(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">XP Reward</label>
                    <input
                      type="number"
                      value={newXp}
                      onChange={(e) => setNewXp(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#FACC15] text-[#0A162B] font-black shadow-lg"
                  >
                    Save & Add Spark
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
