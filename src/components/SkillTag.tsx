"use client";

import { X } from "lucide-react";

interface SkillTagProps {
  skill: string;
  onRemove?: () => void;
}

export default function SkillTag({ skill, onRemove }: SkillTagProps) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-wsc-purple/10 text-wsc-purple-light text-[11px] font-medium border border-wsc-purple/10">
      {skill}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:text-white transition-colors ml-0.5"
        >
          <X size={11} />
        </button>
      )}
    </span>
  );
}
