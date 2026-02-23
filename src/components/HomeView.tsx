"use client";

import {
  Users,
  UserCheck,
  Clock,
  TrendingUp,
  Palette,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import {
  HIRING_STAGES,
  HIRING_STAGE_LABELS,
  ROLES,
  type BoardState,
  type HiringStage,
  type NavPage,
} from "@/types";

interface HomeViewProps {
  boardState: BoardState;
  onNavigate: (page: NavPage) => void;
}

export default function HomeView({ boardState, onNavigate }: HomeViewProps) {
  const candidates = Object.values(boardState.candidates);
  const total = candidates.length;
  const hired = candidates.filter((c) => c.stage === "hired").length;
  const inPipeline = candidates.filter(
    (c) => c.stage !== "hired" && c.stage !== "rejected"
  ).length;
  const recentCount = candidates.filter((c) => {
    const d = new Date(c.createdAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return d >= weekAgo;
  }).length;

  const stageBreakdown: { stage: HiringStage; count: number }[] =
    HIRING_STAGES.filter((s) => s !== "rejected").map((stage) => ({
      stage,
      count: candidates.filter((c) => c.stage === stage).length,
    }));

  const maxStageCount = Math.max(...stageBreakdown.map((s) => s.count), 1);

  const stageBarColors: Record<HiringStage, string> = {
    applied: "from-blue-500 to-blue-400",
    screening: "from-amber-500 to-yellow-400",
    interview: "from-orange-500 to-orange-400",
    offer: "from-wsc-purple to-wsc-purple-light",
    hired: "from-emerald-500 to-green-400",
    rejected: "from-red-500 to-red-400",
  };

  const creativeCandidates = candidates.filter(
    (c) => c.roleCategory === "creative-pod"
  );
  const adminCandidates = candidates.filter(
    (c) => c.roleCategory === "admin-roles"
  );

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Hiring Overview
        </h2>
        <p className="text-sm text-wsc-text-secondary mt-1">
          Track and manage candidates across all open positions
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: "Total Candidates",
            value: total,
            icon: <Users size={20} />,
            color: "from-wsc-purple/20 to-wsc-magenta/10",
            border: "border-wsc-purple/20",
          },
          {
            label: "In Pipeline",
            value: inPipeline,
            icon: <Clock size={20} />,
            color: "from-blue-500/15 to-cyan-500/10",
            border: "border-blue-500/20",
          },
          {
            label: "Hired",
            value: hired,
            icon: <UserCheck size={20} />,
            color: "from-emerald-500/15 to-green-500/10",
            border: "border-emerald-500/20",
          },
          {
            label: "Added This Week",
            value: recentCount,
            icon: <TrendingUp size={20} />,
            color: "from-amber-500/15 to-orange-500/10",
            border: "border-amber-500/20",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`stat-card rounded-xl border ${stat.border} bg-gradient-to-br ${stat.color} p-5`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-wsc-text-secondary">{stat.icon}</span>
            </div>
            <p className="text-3xl font-bold text-white tabular-nums">
              {stat.value}
            </p>
            <p className="text-xs text-wsc-text-secondary mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Pipeline Funnel + Section Cards */}
      <div className="grid grid-cols-3 gap-6">
        {/* Pipeline Chart */}
        <div className="col-span-2 rounded-xl border border-wsc-border bg-gradient-to-br from-white/[0.03] to-transparent p-6">
          <h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">
            Pipeline Stages
          </h3>
          <div className="space-y-3">
            {stageBreakdown.map(({ stage, count }) => (
              <div key={stage} className="flex items-center gap-4">
                <span className="text-xs font-medium text-wsc-text-secondary w-20 text-right">
                  {HIRING_STAGE_LABELS[stage]}
                </span>
                <div className="flex-1 h-7 rounded-md bg-white/[0.03] overflow-hidden">
                  <div
                    className={`h-full rounded-md bg-gradient-to-r ${stageBarColors[stage]} flex items-center px-2.5 transition-all duration-500`}
                    style={{
                      width: `${Math.max(
                        (count / maxStageCount) * 100,
                        count > 0 ? 12 : 0
                      )}%`,
                    }}
                  >
                    {count > 0 && (
                      <span className="text-[11px] font-bold text-white">
                        {count}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Nav Cards */}
        <div className="space-y-4">
          <button
            onClick={() => onNavigate("creative-pod")}
            className="stat-card w-full text-left rounded-xl border border-wsc-purple/15 bg-gradient-to-br from-wsc-purple/10 to-wsc-magenta/5 p-5 group"
          >
            <div className="flex items-center justify-between mb-3">
              <Palette size={20} className="text-wsc-purple-light" />
              <ArrowRight
                size={16}
                className="text-wsc-text-secondary group-hover:text-wsc-purple-light group-hover:translate-x-0.5 transition-all"
              />
            </div>
            <p className="text-2xl font-bold text-white">
              {creativeCandidates.length}
            </p>
            <p className="text-xs text-wsc-text-secondary mt-1">
              Creative Pod Candidates
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {ROLES["creative-pod"].map((role) => {
                const c = creativeCandidates.filter(
                  (cand) => cand.role === role
                ).length;
                return (
                  <span
                    key={role}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-wsc-purple/15 text-wsc-purple-light"
                  >
                    {role}: {c}
                  </span>
                );
              })}
            </div>
          </button>

          <button
            onClick={() => onNavigate("admin-roles")}
            className="stat-card w-full text-left rounded-xl border border-blue-500/15 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 p-5 group"
          >
            <div className="flex items-center justify-between mb-3">
              <ShieldCheck size={20} className="text-blue-400" />
              <ArrowRight
                size={16}
                className="text-wsc-text-secondary group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all"
              />
            </div>
            <p className="text-2xl font-bold text-white">
              {adminCandidates.length}
            </p>
            <p className="text-xs text-wsc-text-secondary mt-1">
              Admin Role Candidates
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {ROLES["admin-roles"].map((role) => {
                const c = adminCandidates.filter(
                  (cand) => cand.role === role
                ).length;
                if (c === 0) return null;
                return (
                  <span
                    key={role}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400"
                  >
                    {role}: {c}
                  </span>
                );
              })}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
