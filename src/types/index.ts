export const HIRING_STAGES = [
  "applied",
  "screening",
  "interview",
  "offer",
  "hired",
  "rejected",
] as const;

export type HiringStage = (typeof HIRING_STAGES)[number];

export const HIRING_STAGE_LABELS: Record<HiringStage, string> = {
  applied: "Applied",
  screening: "Screening",
  interview: "Interview",
  offer: "Offer",
  hired: "Hired",
  rejected: "Rejected",
};

export const ROLE_CATEGORIES = ["creative-pod", "admin-roles"] as const;
export type RoleCategory = (typeof ROLE_CATEGORIES)[number];

export const ROLES: Record<RoleCategory, string[]> = {
  "creative-pod": [
    "Copywriter",
    "Media Buyer",
    "Graphic Designer",
    "Video Editor",
  ],
  "admin-roles": [
    "Operations",
    "Project Management",
    "Virtual Assistant",
    "Other",
  ],
};

export const ROLE_CATEGORY_LABELS: Record<RoleCategory, string> = {
  "creative-pod": "Creative Pod",
  "admin-roles": "Admin Roles",
};

export const CANDIDATE_SOURCES = [
  "LinkedIn",
  "Indeed",
  "Referral",
  "Twitter/X",
  "Upwork",
  "Other",
] as const;

export type CandidateSource = (typeof CANDIDATE_SOURCES)[number];

export interface Candidate {
  id: string;
  name: string;
  role: string;
  roleCategory: RoleCategory;
  stage: HiringStage;
  resumeUrl: string;
  skills: string[];
  source: CandidateSource;
  notes: string;
  location: string;
  email: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export type BoardColumns = Record<HiringStage, string[]>;

export interface BoardState {
  candidates: Record<string, Candidate>;
  columns: BoardColumns;
}

// Navigation
export type NavPage =
  | "home"
  | "creative-pod"
  | "admin-roles"
  | "copywriter"
  | "media-buyer"
  | "graphic-designer"
  | "video-editor"
  | "operations"
  | "project-management"
  | "virtual-assistant"
  | "other";

export const ROLE_TO_NAV: Record<string, NavPage> = {
  Copywriter: "copywriter",
  "Media Buyer": "media-buyer",
  "Graphic Designer": "graphic-designer",
  "Video Editor": "video-editor",
  Operations: "operations",
  "Project Management": "project-management",
  "Virtual Assistant": "virtual-assistant",
  Other: "other",
};

export const NAV_TO_ROLE: Partial<Record<NavPage, string>> = {
  copywriter: "Copywriter",
  "media-buyer": "Media Buyer",
  "graphic-designer": "Graphic Designer",
  "video-editor": "Video Editor",
  operations: "Operations",
  "project-management": "Project Management",
  "virtual-assistant": "Virtual Assistant",
  other: "Other",
};
