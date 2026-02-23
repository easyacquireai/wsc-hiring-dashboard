"use client";

import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { HIRING_STAGES, type BoardColumns, type Candidate } from "@/types";
import KanbanColumn from "./KanbanColumn";

interface KanbanBoardProps {
  columns: BoardColumns;
  candidates: Record<string, Candidate>;
  onDragEnd: (result: DropResult) => void;
  onCardClick: (id: string) => void;
}

export default function KanbanBoard({
  columns,
  candidates,
  onDragEnd,
  onCardClick,
}: KanbanBoardProps) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-3 overflow-x-auto pb-4 kanban-scroll">
        {HIRING_STAGES.map((stage) => (
          <KanbanColumn
            key={stage}
            stage={stage}
            candidateIds={columns[stage]}
            candidates={candidates}
            onCardClick={onCardClick}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
