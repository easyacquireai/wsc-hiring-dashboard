"use client";

import { Droppable } from "@hello-pangea/dnd";
import { HIRING_STAGE_LABELS, type Candidate, type HiringStage } from "@/types";
import CandidateCard from "./CandidateCard";

interface KanbanColumnProps {
  stage: HiringStage;
  candidateIds: string[];
  candidates: Record<string, Candidate>;
  onCardClick: (id: string) => void;
}

const stageDotColors: Record<HiringStage, string> = {
  applied: "bg-blue-400",
  screening: "bg-amber-400",
  interview: "bg-orange-400",
  offer: "bg-wsc-purple-light",
  hired: "bg-emerald-400",
  rejected: "bg-red-400",
};

const stageHighlight: Record<HiringStage, string> = {
  applied: "bg-blue-500/8",
  screening: "bg-amber-500/8",
  interview: "bg-orange-500/8",
  offer: "bg-wsc-purple/8",
  hired: "bg-emerald-500/8",
  rejected: "bg-red-500/8",
};

export default function KanbanColumn({
  stage,
  candidateIds,
  candidates,
  onCardClick,
}: KanbanColumnProps) {
  return (
    <div className="flex-shrink-0 w-[280px] flex flex-col column-glass rounded-xl border border-wsc-border overflow-hidden max-h-[calc(100vh-200px)]">
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-wsc-border">
        <span
          className={`w-2 h-2 rounded-full ${stageDotColors[stage]} shadow-sm`}
        />
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">
          {HIRING_STAGE_LABELS[stage]}
        </h3>
        <span className="ml-auto text-[10px] font-bold text-wsc-text-secondary bg-white/5 px-2 py-0.5 rounded-full tabular-nums">
          {candidateIds.length}
        </span>
      </div>

      <Droppable droppableId={stage}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto column-scroll p-2.5 min-h-[100px] transition-colors duration-200 ${
              snapshot.isDraggingOver ? stageHighlight[stage] : ""
            }`}
          >
            {candidateIds.map((id, index) => {
              const candidate = candidates[id];
              if (!candidate) return null;
              return (
                <CandidateCard
                  key={id}
                  candidate={candidate}
                  index={index}
                  onClick={() => onCardClick(id)}
                />
              );
            })}
            {provided.placeholder}
            {candidateIds.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex items-center justify-center h-20 text-[11px] text-wsc-text-secondary/40">
                Drop candidates here
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
