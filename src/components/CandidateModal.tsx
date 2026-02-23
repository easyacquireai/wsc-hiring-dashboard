"use client";

import {
  X,
  MapPin,
  Mail,
  Phone,
  Link,
  Calendar,
  Pencil,
  Trash2,
} from "lucide-react";
import { HIRING_STAGE_LABELS, ROLE_CATEGORY_LABELS, type Candidate } from "@/types";
import SkillTag from "./SkillTag";

interface CandidateModalProps {
  candidate: Candidate;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function CandidateModal({
  candidate,
  onClose,
  onEdit,
  onDelete,
}: CandidateModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-12"
      onClick={onClose}
    >
      <div
        className="modal-glass border border-wsc-border rounded-2xl w-full max-w-lg mx-4 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-5 border-b border-wsc-border">
          <div>
            <h2 className="text-lg font-bold text-white">{candidate.name}</h2>
            <p className="text-sm gradient-text font-semibold">
              {candidate.role}
            </p>
            <p className="text-xs text-wsc-text-secondary mt-0.5">
              {ROLE_CATEGORY_LABELS[candidate.roleCategory]}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="p-2 rounded-lg hover:bg-white/5 text-wsc-text-secondary hover:text-white transition-colors"
              title="Edit"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={onDelete}
              className="p-2 rounded-lg hover:bg-red-500/10 text-wsc-text-secondary hover:text-red-400 transition-colors"
              title="Delete"
            >
              <Trash2 size={15} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/5 text-wsc-text-secondary hover:text-white transition-colors"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-wsc-purple/15 text-wsc-purple-light border border-wsc-purple/10">
              {HIRING_STAGE_LABELS[candidate.stage]}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-wsc-text-secondary border border-wsc-border">
              via {candidate.source}
            </span>
          </div>

          <div className="space-y-2.5">
            {candidate.location && (
              <div className="flex items-center gap-2.5 text-sm text-wsc-text">
                <MapPin size={14} className="text-wsc-text-secondary shrink-0" />
                {candidate.location}
              </div>
            )}
            {candidate.email && (
              <div className="flex items-center gap-2.5 text-sm text-wsc-text">
                <Mail size={14} className="text-wsc-text-secondary shrink-0" />
                <a
                  href={`mailto:${candidate.email}`}
                  className="hover:text-wsc-purple-light transition-colors"
                >
                  {candidate.email}
                </a>
              </div>
            )}
            {candidate.phone && (
              <div className="flex items-center gap-2.5 text-sm text-wsc-text">
                <Phone size={14} className="text-wsc-text-secondary shrink-0" />
                {candidate.phone}
              </div>
            )}
            {candidate.resumeUrl && (
              <div className="flex items-center gap-2.5 text-sm text-wsc-text">
                <Link size={14} className="text-wsc-text-secondary shrink-0" />
                <a
                  href={candidate.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-wsc-purple-light transition-colors underline underline-offset-2 decoration-wsc-purple/30"
                >
                  View Resume
                </a>
              </div>
            )}
          </div>

          {candidate.skills.length > 0 && (
            <div>
              <h4 className="text-[10px] font-bold text-wsc-text-secondary mb-2 uppercase tracking-[0.15em]">
                Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {candidate.skills.map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            </div>
          )}

          {candidate.notes && (
            <div>
              <h4 className="text-[10px] font-bold text-wsc-text-secondary mb-2 uppercase tracking-[0.15em]">
                Notes
              </h4>
              <p className="text-sm text-wsc-text bg-white/[0.03] border border-wsc-border rounded-lg p-3 whitespace-pre-wrap leading-relaxed">
                {candidate.notes}
              </p>
            </div>
          )}

          <div className="flex items-center gap-4 pt-3 border-t border-wsc-border">
            <div className="flex items-center gap-1.5 text-[11px] text-wsc-text-secondary/60">
              <Calendar size={11} />
              Added{" "}
              {new Date(candidate.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
            {candidate.updatedAt !== candidate.createdAt && (
              <div className="text-[11px] text-wsc-text-secondary/60">
                Updated{" "}
                {new Date(candidate.updatedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
