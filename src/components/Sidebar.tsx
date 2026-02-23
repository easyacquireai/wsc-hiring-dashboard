"use client";

import Image from "next/image";
import {
  Home,
  Palette,
  ShieldCheck,
  PenTool,
  Megaphone,
  Image as ImageIcon,
  Film,
  Settings,
  FolderKanban,
  Users,
  HelpCircle,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { ROLES, type NavPage } from "@/types";

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  candidateCounts: Record<string, number>;
}

const roleIcons: Record<string, React.ReactNode> = {
  Copywriter: <PenTool size={16} />,
  "Media Buyer": <Megaphone size={16} />,
  "Graphic Designer": <ImageIcon size={16} />,
  "Video Editor": <Film size={16} />,
  Operations: <Settings size={16} />,
  "Project Management": <FolderKanban size={16} />,
  "Virtual Assistant": <Users size={16} />,
  Other: <HelpCircle size={16} />,
};

const roleNavKeys: Record<string, NavPage> = {
  Copywriter: "copywriter",
  "Media Buyer": "media-buyer",
  "Graphic Designer": "graphic-designer",
  "Video Editor": "video-editor",
  Operations: "operations",
  "Project Management": "project-management",
  "Virtual Assistant": "virtual-assistant",
  Other: "other",
};

export default function Sidebar({
  activePage,
  onNavigate,
  candidateCounts,
}: SidebarProps) {
  const [creativeOpen, setCreativeOpen] = useState(true);
  const [adminOpen, setAdminOpen] = useState(true);

  const creativePages: NavPage[] = [
    "creative-pod",
    "copywriter",
    "media-buyer",
    "graphic-designer",
    "video-editor",
  ];
  const adminPages: NavPage[] = [
    "admin-roles",
    "operations",
    "project-management",
    "virtual-assistant",
    "other",
  ];

  return (
    <aside className="sidebar-glass w-64 h-screen flex flex-col border-r border-wsc-border fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-wsc-border">
        <Image
          src="/wsc-logo.png"
          alt="We Scale Creators"
          width={32}
          height={32}
        />
        <div>
          <h1 className="text-sm font-bold text-white tracking-tight">
            We Scale Creators
          </h1>
          <p className="text-[10px] text-wsc-text-secondary tracking-widest uppercase">
            Hiring Dashboard
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {/* Home */}
        <button
          onClick={() => onNavigate("home")}
          className={`nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activePage === "home"
              ? "active bg-wsc-purple/10 text-white"
              : "text-wsc-text-secondary hover:text-wsc-text hover:bg-white/5"
          }`}
        >
          <Home size={18} />
          <span>Dashboard</span>
        </button>

        {/* Creative Pod Section */}
        <div className="pt-4">
          <button
            onClick={() => setCreativeOpen(!creativeOpen)}
            className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-wsc-text-secondary/60 hover:text-wsc-text-secondary transition-colors"
          >
            {creativeOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            Creative Pod
          </button>

          {creativeOpen && (
            <div className="mt-1 space-y-0.5 animate-fade-in">
              {/* All Creative */}
              <button
                onClick={() => onNavigate("creative-pod")}
                className={`nav-item w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  activePage === "creative-pod"
                    ? "active bg-wsc-purple/10 text-white font-medium"
                    : "text-wsc-text-secondary hover:text-wsc-text hover:bg-white/5"
                }`}
              >
                <Palette size={16} />
                <span>All Creative</span>
                <span className="ml-auto text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-wsc-purple/15 text-wsc-purple-light">
                  {candidateCounts["creative-pod"] || 0}
                </span>
              </button>

              {/* Individual Creative Roles */}
              {ROLES["creative-pod"].map((role) => (
                <button
                  key={role}
                  onClick={() => onNavigate(roleNavKeys[role])}
                  className={`nav-item w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                    activePage === roleNavKeys[role]
                      ? "active bg-wsc-purple/10 text-white font-medium"
                      : "text-wsc-text-secondary hover:text-wsc-text hover:bg-white/5"
                  }`}
                >
                  {roleIcons[role]}
                  <span>{role}</span>
                  <span className="ml-auto text-[10px] font-medium text-wsc-text-secondary/60">
                    {candidateCounts[role] || 0}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Admin Roles Section */}
        <div className="pt-3">
          <button
            onClick={() => setAdminOpen(!adminOpen)}
            className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-wsc-text-secondary/60 hover:text-wsc-text-secondary transition-colors"
          >
            {adminOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            Admin Roles
          </button>

          {adminOpen && (
            <div className="mt-1 space-y-0.5 animate-fade-in">
              {/* All Admin */}
              <button
                onClick={() => onNavigate("admin-roles")}
                className={`nav-item w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  activePage === "admin-roles"
                    ? "active bg-wsc-purple/10 text-white font-medium"
                    : "text-wsc-text-secondary hover:text-wsc-text hover:bg-white/5"
                }`}
              >
                <ShieldCheck size={16} />
                <span>All Admin</span>
                <span className="ml-auto text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-wsc-purple/15 text-wsc-purple-light">
                  {candidateCounts["admin-roles"] || 0}
                </span>
              </button>

              {/* Individual Admin Roles */}
              {ROLES["admin-roles"].map((role) => (
                <button
                  key={role}
                  onClick={() => onNavigate(roleNavKeys[role])}
                  className={`nav-item w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                    activePage === roleNavKeys[role]
                      ? "active bg-wsc-purple/10 text-white font-medium"
                      : "text-wsc-text-secondary hover:text-wsc-text hover:bg-white/5"
                  }`}
                >
                  {roleIcons[role]}
                  <span>{role}</span>
                  <span className="ml-auto text-[10px] font-medium text-wsc-text-secondary/60">
                    {candidateCounts[role] || 0}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-wsc-border">
        <p className="text-[10px] text-wsc-text-secondary/40 text-center">
          WSC Hiring v2.0
        </p>
      </div>
    </aside>
  );
}
