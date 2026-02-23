"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import {
  HIRING_STAGES,
  HIRING_STAGE_LABELS,
  ROLES,
  ROLE_CATEGORIES,
  ROLE_CATEGORY_LABELS,
  CANDIDATE_SOURCES,
  type Candidate,
  type CandidateSource,
  type HiringStage,
} from "@/types";
import SkillTag from "./SkillTag";

interface CandidateFormProps {
  candidate?: Candidate;
  defaultRole?: string;
  onSubmit: (data: FormData) => void;
  onClose: () => void;
}

interface FormData {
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
}

const inputClass =
  "w-full px-3 py-2.5 rounded-lg bg-white/[0.04] border border-wsc-border text-white text-sm placeholder-wsc-text-secondary/50 focus:outline-none focus:border-wsc-purple/40 focus:bg-white/[0.06] transition-all";

export default function CandidateForm({
  candidate,
  defaultRole,
  onSubmit,
  onClose,
}: CandidateFormProps) {
  const [name, setName] = useState(candidate?.name ?? "");
  const [role, setRole] = useState(candidate?.role ?? defaultRole ?? "");
  const [stage, setStage] = useState<HiringStage>(
    candidate?.stage ?? "applied"
  );
  const [resumeUrl, setResumeUrl] = useState(candidate?.resumeUrl ?? "");
  const [skills, setSkills] = useState<string[]>(candidate?.skills ?? []);
  const [skillInput, setSkillInput] = useState("");
  const [source, setSource] = useState<CandidateSource>(
    candidate?.source ?? "LinkedIn"
  );
  const [notes, setNotes] = useState(candidate?.notes ?? "");
  const [location, setLocation] = useState(candidate?.location ?? "");
  const [email, setEmail] = useState(candidate?.email ?? "");
  const [phone, setPhone] = useState(candidate?.phone ?? "");

  const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && skillInput.trim()) {
      e.preventDefault();
      const newSkill = skillInput.trim();
      if (!skills.includes(newSkill)) {
        setSkills([...skills, newSkill]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role) return;

    onSubmit({
      name: name.trim(),
      role,
      stage,
      resumeUrl: resumeUrl.trim(),
      skills,
      source,
      notes: notes.trim(),
      location: location.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
  };

  const isEditing = !!candidate;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-8"
      onClick={onClose}
    >
      <div
        className="modal-glass border border-wsc-border rounded-2xl w-full max-w-lg mx-4 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-wsc-border">
          <h2 className="text-base font-bold text-white">
            {isEditing ? "Edit Candidate" : "Add Candidate"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/5 text-wsc-text-secondary hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
              Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
                Role *
              </label>
              <select
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={inputClass}
              >
                <option value="">Select role...</option>
                {ROLE_CATEGORIES.map((cat) => (
                  <optgroup key={cat} label={ROLE_CATEGORY_LABELS[cat]}>
                    {ROLES[cat].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
                Stage
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as HiringStage)}
                className={inputClass}
              >
                {HIRING_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {HIRING_STAGE_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
                Source
              </label>
              <select
                value={source}
                onChange={(e) =>
                  setSource(e.target.value as CandidateSource)
                }
                className={inputClass}
              >
                {CANDIDATE_SOURCES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, State"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
                Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="555-0123"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
              Resume Link
            </label>
            <input
              type="url"
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              placeholder="https://drive.google.com/..."
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
              Skills{" "}
              <span className="font-normal normal-case tracking-normal text-wsc-text-secondary/40">
                press Enter to add
              </span>
            </label>
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleSkillKeyDown}
              placeholder="Type a skill..."
              className={inputClass}
            />
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {skills.map((skill, i) => (
                  <SkillTag
                    key={`${skill}-${i}`}
                    skill={skill}
                    onRemove={() => removeSkill(i)}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-wsc-text-secondary uppercase tracking-[0.15em] mb-1.5">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any notes about this candidate..."
              rows={3}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex gap-3 justify-end pt-3 border-t border-wsc-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-wsc-text bg-white/5 hover:bg-white/8 border border-wsc-border transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-wsc-purple to-wsc-magenta hover:opacity-90 transition-opacity glow-purple"
            >
              {isEditing ? "Save Changes" : "Add Candidate"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
