"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { type DropResult } from "@hello-pangea/dnd";
import { Plus, Users } from "lucide-react";
import {
  ROLES,
  ROLE_CATEGORY_LABELS,
  NAV_TO_ROLE,
  type NavPage,
  type RoleCategory,
  type HiringStage,
  type CandidateSource,
} from "@/types";
import { useBoardState } from "@/hooks/useBoardState";
import Sidebar from "./Sidebar";
import HomeView from "./HomeView";
import KanbanBoard from "./KanbanBoard";
import CandidateModal from "./CandidateModal";
import CandidateForm from "./CandidateForm";
import ConfirmDialog from "./ConfirmDialog";

type ModalState =
  | { type: "none" }
  | { type: "add"; defaultRole?: string }
  | { type: "view"; candidateId: string }
  | { type: "edit"; candidateId: string }
  | { type: "confirmDelete"; candidateId: string };

export default function Dashboard() {
  const {
    boardState,
    isHydrated,
    addCandidate,
    updateCandidate,
    deleteCandidate,
    moveCandidate,
    reorderInColumn,
    getFilteredColumns,
  } = useBoardState();

  const [activePage, setActivePage] = useState<NavPage>("home");
  const [modal, setModal] = useState<ModalState>({ type: "none" });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Compute candidate counts for sidebar badges
  const candidateCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const candidates = Object.values(boardState.candidates);

    counts["creative-pod"] = candidates.filter(
      (c) => c.roleCategory === "creative-pod"
    ).length;
    counts["admin-roles"] = candidates.filter(
      (c) => c.roleCategory === "admin-roles"
    ).length;

    for (const roles of Object.values(ROLES)) {
      for (const role of roles) {
        counts[role] = candidates.filter((c) => c.role === role).length;
      }
    }

    return counts;
  }, [boardState.candidates]);

  // Determine which filter to apply based on current page
  const currentFilter = useMemo((): {
    category: RoleCategory | "all";
    role?: string;
  } => {
    if (activePage === "home") return { category: "all" };
    if (activePage === "creative-pod") return { category: "creative-pod" };
    if (activePage === "admin-roles") return { category: "admin-roles" };
    const role = NAV_TO_ROLE[activePage];
    if (role) {
      const cat = ROLES["creative-pod"].includes(role)
        ? "creative-pod"
        : "admin-roles";
      return { category: cat, role };
    }
    return { category: "all" };
  }, [activePage]);

  const filteredColumns = getFilteredColumns(
    currentFilter.category,
    currentFilter.role
  );

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      const { destination, source, draggableId } = result;

      if (!destination) return;
      if (
        destination.droppableId === source.droppableId &&
        destination.index === source.index
      )
        return;

      const fromStage = source.droppableId as HiringStage;
      const toStage = destination.droppableId as HiringStage;

      const isFiltered = currentFilter.category !== "all" || currentFilter.role;

      if (fromStage === toStage) {
        if (isFiltered) {
          const filteredIds = filteredColumns[fromStage];
          const candidateId = filteredIds[source.index];
          const fullColumn = boardState.columns[fromStage];
          const realFromIndex = fullColumn.indexOf(candidateId);
          const targetId = filteredIds[destination.index];
          const realToIndex = fullColumn.indexOf(targetId);
          if (realFromIndex !== -1 && realToIndex !== -1) {
            reorderInColumn(fromStage, realFromIndex, realToIndex);
          }
        } else {
          reorderInColumn(fromStage, source.index, destination.index);
        }
      } else {
        if (isFiltered) {
          const filteredDestIds = filteredColumns[toStage];
          const fullDestColumn = boardState.columns[toStage];
          let realDestIndex: number;
          if (destination.index >= filteredDestIds.length) {
            realDestIndex = fullDestColumn.length;
          } else {
            const targetId = filteredDestIds[destination.index];
            realDestIndex = fullDestColumn.indexOf(targetId);
            if (realDestIndex === -1) realDestIndex = fullDestColumn.length;
          }
          moveCandidate(draggableId, fromStage, toStage, realDestIndex);
        } else {
          moveCandidate(draggableId, fromStage, toStage, destination.index);
        }
      }
    },
    [
      currentFilter,
      filteredColumns,
      boardState.columns,
      reorderInColumn,
      moveCandidate,
    ]
  );

  const handleAddSubmit = (data: {
    name: string;
    role: string;
    stage: HiringStage;
    resumeUrl: string;
    skills: string[];
    source: CandidateSource;
    notes: string;
    location: string;
    email: string;
    phone: string;
  }) => {
    addCandidate(data);
    setModal({ type: "none" });
  };

  const handleEditSubmit = (data: {
    name: string;
    role: string;
    stage: HiringStage;
    resumeUrl: string;
    skills: string[];
    source: CandidateSource;
    notes: string;
    location: string;
    email: string;
    phone: string;
  }) => {
    if (modal.type === "edit") {
      updateCandidate(modal.candidateId, data);
      setModal({ type: "view", candidateId: modal.candidateId });
    }
  };

  const handleDeleteConfirm = () => {
    if (modal.type === "confirmDelete") {
      deleteCandidate(modal.candidateId);
      setModal({ type: "none" });
    }
  };

  // Get page title and description
  const pageInfo = useMemo(() => {
    if (activePage === "home") return null;
    if (activePage === "creative-pod")
      return {
        title: "Creative Pod",
        desc: "All creative role candidates",
      };
    if (activePage === "admin-roles")
      return { title: "Admin Roles", desc: "All admin role candidates" };
    const role = NAV_TO_ROLE[activePage];
    if (role) {
      const cat = ROLES["creative-pod"].includes(role)
        ? "creative-pod"
        : "admin-roles";
      return {
        title: role,
        desc: `${ROLE_CATEGORY_LABELS[cat]} — ${role} candidates`,
      };
    }
    return { title: "All Candidates", desc: "" };
  }, [activePage]);

  // Default role for add form when on a specific role page
  const defaultAddRole = NAV_TO_ROLE[activePage] || undefined;

  if (!isMounted || !isHydrated) {
    return (
      <div className="flex min-h-screen">
        <div className="w-64 sidebar-glass border-r border-wsc-border" />
        <div className="flex-1 ml-64 p-8">
          <div className="space-y-6">
            <div className="w-48 h-8 rounded-lg bg-white/5 animate-pulse" />
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 rounded-xl bg-white/[0.03] animate-pulse"
                />
              ))}
            </div>
            <div className="flex gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-[280px] h-60 rounded-xl bg-white/[0.03] animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const candidateCount = Object.values(filteredColumns).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        candidateCounts={candidateCounts}
      />

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        {activePage === "home" ? (
          <HomeView boardState={boardState} onNavigate={setActivePage} />
        ) : (
          <div className="flex-1 flex flex-col min-h-0">
            {/* Page Header */}
            <div className="flex items-center justify-between px-8 pt-8 pb-4">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {pageInfo?.title}
                </h2>
                <div className="flex items-center gap-3 mt-1">
                  <p className="text-sm text-wsc-text-secondary">
                    {pageInfo?.desc}
                  </p>
                  <span className="flex items-center gap-1.5 text-xs text-wsc-text-secondary/60">
                    <Users size={12} />
                    {candidateCount}
                  </span>
                </div>
              </div>
              <button
                onClick={() =>
                  setModal({ type: "add", defaultRole: defaultAddRole })
                }
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-wsc-purple to-wsc-magenta hover:opacity-90 transition-opacity glow-purple"
              >
                <Plus size={16} />
                Add Candidate
              </button>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 min-h-0 px-8 pb-6">
              <KanbanBoard
                columns={filteredColumns}
                candidates={boardState.candidates}
                onDragEnd={handleDragEnd}
                onCardClick={(id) =>
                  setModal({ type: "view", candidateId: id })
                }
              />
            </div>
          </div>
        )}

        {/* Modals */}
        {(modal.type === "add") && (
          <CandidateForm
            defaultRole={modal.type === "add" ? modal.defaultRole : undefined}
            onSubmit={handleAddSubmit}
            onClose={() => setModal({ type: "none" })}
          />
        )}

        {modal.type === "view" &&
          boardState.candidates[modal.candidateId] && (
            <CandidateModal
              candidate={boardState.candidates[modal.candidateId]}
              onClose={() => setModal({ type: "none" })}
              onEdit={() =>
                setModal({ type: "edit", candidateId: modal.candidateId })
              }
              onDelete={() =>
                setModal({
                  type: "confirmDelete",
                  candidateId: modal.candidateId,
                })
              }
            />
          )}

        {modal.type === "edit" &&
          boardState.candidates[modal.candidateId] && (
            <CandidateForm
              candidate={boardState.candidates[modal.candidateId]}
              onSubmit={handleEditSubmit}
              onClose={() =>
                setModal({ type: "view", candidateId: modal.candidateId })
              }
            />
          )}

        {modal.type === "confirmDelete" &&
          boardState.candidates[modal.candidateId] && (
            <ConfirmDialog
              title="Delete Candidate"
              message={`Are you sure you want to remove ${boardState.candidates[modal.candidateId].name}? This cannot be undone.`}
              onConfirm={handleDeleteConfirm}
              onCancel={() =>
                setModal({ type: "view", candidateId: modal.candidateId })
              }
            />
          )}
      </main>
    </div>
  );
}
