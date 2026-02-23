"use client";

import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  HIRING_STAGES,
  type BoardState,
  type BoardColumns,
  type Candidate,
  type HiringStage,
  type RoleCategory,
} from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { getRoleCategoryForRole } from "@/lib/utils";

function createEmptyColumns(): BoardColumns {
  const columns = {} as BoardColumns;
  for (const stage of HIRING_STAGES) {
    columns[stage] = [];
  }
  return columns;
}

function createSeedData(): BoardState {
  const now = new Date().toISOString();
  const candidates: Record<string, Candidate> = {};
  const columns = createEmptyColumns();

  const seeds: Omit<Candidate, "id" | "createdAt" | "updatedAt">[] = [
    // Creative Pod - Copywriters
    {
      name: "Sarah Chen",
      role: "Copywriter",
      roleCategory: "creative-pod",
      stage: "screening",
      resumeUrl: "",
      skills: ["Direct Response", "VSL Scripts", "Email Copy"],
      source: "LinkedIn",
      notes: "Strong portfolio in DTC copy. 5 years experience.",
      location: "Austin, TX",
      email: "sarah.chen@email.com",
      phone: "",
    },
    {
      name: "David Park",
      role: "Copywriter",
      roleCategory: "creative-pod",
      stage: "applied",
      resumeUrl: "",
      skills: ["Sales Pages", "Facebook Ad Copy", "Storytelling"],
      source: "Referral",
      notes: "Freelance copywriter looking for full-time. Referred by Brad.",
      location: "Chicago, IL",
      email: "david.park@email.com",
      phone: "555-0199",
    },
    // Creative Pod - Video Editors
    {
      name: "Marcus Rivera",
      role: "Video Editor",
      roleCategory: "creative-pod",
      stage: "interview",
      resumeUrl: "",
      skills: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
      source: "Referral",
      notes: "Referred by Tyler. Has experience with long-form content.",
      location: "Los Angeles, CA",
      email: "marcus.r@email.com",
      phone: "555-0142",
    },
    {
      name: "Lena Okafor",
      role: "Video Editor",
      roleCategory: "creative-pod",
      stage: "applied",
      resumeUrl: "",
      skills: ["Final Cut Pro", "Motion Graphics", "Color Grading"],
      source: "Indeed",
      notes: "YouTube creator editor with 3 years experience.",
      location: "Atlanta, GA",
      email: "lena.o@email.com",
      phone: "",
    },
    // Creative Pod - Media Buyers
    {
      name: "Priya Patel",
      role: "Media Buyer",
      roleCategory: "creative-pod",
      stage: "offer",
      resumeUrl: "",
      skills: ["Facebook Ads", "Google Ads", "TikTok Ads", "Analytics"],
      source: "Indeed",
      notes: "Managed $500K+ monthly ad spend. Strong ROAS track record.",
      location: "Miami, FL",
      email: "priya.patel@email.com",
      phone: "555-0283",
    },
    // Creative Pod - Graphic Designers
    {
      name: "Alex Thompson",
      role: "Graphic Designer",
      roleCategory: "creative-pod",
      stage: "screening",
      resumeUrl: "",
      skills: ["Figma", "Photoshop", "Ad Creatives", "Brand Identity"],
      source: "Twitter/X",
      notes: "Impressive ad creative portfolio. Great aesthetic sense.",
      location: "Denver, CO",
      email: "alex.t@email.com",
      phone: "555-0391",
    },
    {
      name: "Nina Kowalski",
      role: "Graphic Designer",
      roleCategory: "creative-pod",
      stage: "applied",
      resumeUrl: "",
      skills: ["Illustrator", "Figma", "UI/UX", "Branding"],
      source: "Upwork",
      notes: "Strong portfolio. Previously at a performance marketing agency.",
      location: "Portland, OR",
      email: "nina.k@email.com",
      phone: "",
    },
    // Admin - Project Management
    {
      name: "Jordan Kim",
      role: "Project Management",
      roleCategory: "admin-roles",
      stage: "interview",
      resumeUrl: "",
      skills: ["Asana", "Slack", "Team Leadership", "Agile"],
      source: "LinkedIn",
      notes: "PM with agency background. Familiar with creative workflows.",
      location: "Phoenix, AZ",
      email: "jordan.kim@email.com",
      phone: "",
    },
    // Admin - Operations
    {
      name: "Tara Nguyen",
      role: "Operations",
      roleCategory: "admin-roles",
      stage: "applied",
      resumeUrl: "",
      skills: ["Process Design", "SOPs", "ActiveCampaign", "Automation"],
      source: "LinkedIn",
      notes: "Ops specialist. Previously scaled a 20-person agency.",
      location: "San Diego, CA",
      email: "tara.n@email.com",
      phone: "555-0417",
    },
    // Admin - Virtual Assistant
    {
      name: "Amara Diallo",
      role: "Virtual Assistant",
      roleCategory: "admin-roles",
      stage: "screening",
      resumeUrl: "",
      skills: ["Calendar Management", "Data Entry", "Customer Support"],
      source: "Upwork",
      notes: "Experienced VA. Strong English. Timezone overlap with AZ.",
      location: "Remote (Philippines)",
      email: "amara.d@email.com",
      phone: "",
    },
  ];

  for (const seed of seeds) {
    const id = uuidv4();
    candidates[id] = { ...seed, id, createdAt: now, updatedAt: now };
    columns[seed.stage].push(id);
  }

  return { candidates, columns };
}

const INITIAL_STATE: BoardState = {
  candidates: {},
  columns: createEmptyColumns(),
};

export function useBoardState() {
  const [boardState, setBoardState, isHydrated] = useLocalStorage<BoardState>(
    "wsc-hiring-board-v2",
    INITIAL_STATE
  );

  const needsSeed =
    isHydrated && Object.keys(boardState.candidates).length === 0;

  if (needsSeed) {
    const seeded = createSeedData();
    setBoardState(seeded);
  }

  const effectiveState = needsSeed ? createSeedData() : boardState;

  const addCandidate = useCallback(
    (
      data: Omit<Candidate, "id" | "createdAt" | "updatedAt" | "roleCategory">
    ) => {
      const id = uuidv4();
      const now = new Date().toISOString();
      const roleCategory = getRoleCategoryForRole(data.role);
      const candidate: Candidate = {
        ...data,
        id,
        roleCategory,
        createdAt: now,
        updatedAt: now,
      };

      setBoardState((prev) => ({
        candidates: { ...prev.candidates, [id]: candidate },
        columns: {
          ...prev.columns,
          [candidate.stage]: [...prev.columns[candidate.stage], id],
        },
      }));
    },
    [setBoardState]
  );

  const updateCandidate = useCallback(
    (id: string, data: Partial<Omit<Candidate, "id" | "createdAt">>) => {
      setBoardState((prev) => {
        const existing = prev.candidates[id];
        if (!existing) return prev;

        const updatedData = { ...data };
        if (updatedData.role) {
          updatedData.roleCategory = getRoleCategoryForRole(updatedData.role);
        }

        const updated: Candidate = {
          ...existing,
          ...updatedData,
          updatedAt: new Date().toISOString(),
        };

        let columns = prev.columns;

        if (data.stage && data.stage !== existing.stage) {
          columns = { ...columns };
          columns[existing.stage] = columns[existing.stage].filter(
            (cid) => cid !== id
          );
          columns[data.stage] = [...columns[data.stage], id];
        }

        return {
          candidates: { ...prev.candidates, [id]: updated },
          columns,
        };
      });
    },
    [setBoardState]
  );

  const deleteCandidate = useCallback(
    (id: string) => {
      setBoardState((prev) => {
        const candidate = prev.candidates[id];
        if (!candidate) return prev;

        const { [id]: _, ...remainingCandidates } = prev.candidates;
        const columns = { ...prev.columns };
        columns[candidate.stage] = columns[candidate.stage].filter(
          (cid) => cid !== id
        );

        return { candidates: remainingCandidates, columns };
      });
    },
    [setBoardState]
  );

  const moveCandidate = useCallback(
    (
      candidateId: string,
      fromStage: HiringStage,
      toStage: HiringStage,
      toIndex: number
    ) => {
      setBoardState((prev) => {
        const candidate = prev.candidates[candidateId];
        if (!candidate) return prev;

        const columns = { ...prev.columns };
        columns[fromStage] = columns[fromStage].filter(
          (id) => id !== candidateId
        );
        const toCol = [...columns[toStage]];
        toCol.splice(toIndex, 0, candidateId);
        columns[toStage] = toCol;

        return {
          candidates: {
            ...prev.candidates,
            [candidateId]: {
              ...candidate,
              stage: toStage,
              updatedAt: new Date().toISOString(),
            },
          },
          columns,
        };
      });
    },
    [setBoardState]
  );

  const reorderInColumn = useCallback(
    (stage: HiringStage, startIndex: number, endIndex: number) => {
      setBoardState((prev) => {
        const col = [...prev.columns[stage]];
        const [removed] = col.splice(startIndex, 1);
        col.splice(endIndex, 0, removed);

        return {
          ...prev,
          columns: { ...prev.columns, [stage]: col },
        };
      });
    },
    [setBoardState]
  );

  const getFilteredColumns = useCallback(
    (
      roleCategory: RoleCategory | "all",
      specificRole?: string
    ): BoardColumns => {
      const filtered = {} as BoardColumns;
      for (const stage of HIRING_STAGES) {
        filtered[stage] = effectiveState.columns[stage].filter((id) => {
          const candidate = effectiveState.candidates[id];
          if (!candidate) return false;
          if (specificRole) return candidate.role === specificRole;
          if (roleCategory === "all") return true;
          return candidate.roleCategory === roleCategory;
        });
      }
      return filtered;
    },
    [effectiveState]
  );

  const getCandidatesByRole = useCallback(
    (role: string): Candidate[] => {
      return Object.values(effectiveState.candidates).filter(
        (c) => c.role === role
      );
    },
    [effectiveState]
  );

  const getCandidatesByCategory = useCallback(
    (category: RoleCategory): Candidate[] => {
      return Object.values(effectiveState.candidates).filter(
        (c) => c.roleCategory === category
      );
    },
    [effectiveState]
  );

  return {
    boardState: effectiveState,
    isHydrated,
    addCandidate,
    updateCandidate,
    deleteCandidate,
    moveCandidate,
    reorderInColumn,
    getFilteredColumns,
    getCandidatesByRole,
    getCandidatesByCategory,
  };
}
