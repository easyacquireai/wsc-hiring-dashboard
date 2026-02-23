"use client";

import { Draggable } from "@hello-pangea/dnd";
import { MapPin } from "lucide-react";
import type { Candidate } from "@/types";

interface CandidateCardProps {
  candidate: Candidate;
  index: number;
  onClick: () => void;
}

export default function CandidateCard({
  candidate,
  index,
  onClick,
}: CandidateCardProps) {
  const visibleSkills = candidate.skills.slice(0, 2);
  const extraCount = candidate.skills.length - 2;

  return (
    <Draggable draggableId={candidate.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`card-glass mb-2 p-3 rounded-lg border border-wsc-border cursor-pointer
            ${
              snapshot.isDragging
                ? "!bg-wsc-purple/10 !border-wsc-purple/30 shadow-xl shadow-wsc-purple/10 rotate-[1.5deg] scale-[1.02]"
                : ""
            }`}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-[13px] font-semibold text-white leading-tight">
              {candidate.name}
            </h4>
          </div>

          <p className="text-[11px] font-medium gradient-text mb-1.5">
            {candidate.role}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {candidate.location && (
                <div className="flex items-center gap-1 text-[10px] text-wsc-text-secondary">
                  <MapPin size={10} />
                  <span>{candidate.location}</span>
                </div>
              )}
            </div>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-white/5 text-wsc-text-secondary">
              {candidate.source}
            </span>
          </div>

          {visibleSkills.length > 0 && (
            <div className="flex items-center gap-1 mt-2 flex-wrap">
              {visibleSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-1.5 py-0.5 rounded-md bg-wsc-purple/10 text-[9px] font-medium text-wsc-purple-light"
                >
                  {skill}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="text-[9px] text-wsc-text-secondary/50">
                  +{extraCount}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
