"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import FieldInput from "./FieldInput";
import type { WorkExperience, Education, Skill, Certification, Project, Award } from "@/lib/types/resume";

interface SectionEditorProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function SectionEditor({ title, children, defaultOpen = true }: SectionEditorProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <h3 className="font-semibold text-lg">{title}</h3>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="p-4">{children}</div>}
    </div>
  );
}

interface WorkExperienceEditorProps {
  experiences: WorkExperience[];
  onAdd: () => void;
  onUpdate: (id: string, exp: Partial<WorkExperience>) => void;
  onRemove: (id: string) => void;
}

export function WorkExperienceEditor({
  experiences,
  onAdd,
  onUpdate,
  onRemove,
}: WorkExperienceEditorProps) {
  return (
    <SectionEditor title="Work Experience">
      <div className="space-y-4">
        {experiences.map((exp) => (
          <div key={exp.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-semibold">Experience #{experiences.indexOf(exp) + 1}</h4>
              <Button variant="ghost" size="sm" onClick={() => onRemove(exp.id)}>
                <Trash2 size={16} />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
              <FieldInput
                label="Position"
                value={exp.position}
                onChange={(value) => onUpdate(exp.id, { position: value })}
                placeholder="Software Engineer"
              />
              <FieldInput
                label="Company"
                value={exp.company}
                onChange={(value) => onUpdate(exp.id, { company: value })}
                placeholder="Tech Company Inc."
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-3">
              <FieldInput
                label="Start Date"
                value={exp.startDate}
                onChange={(value) => onUpdate(exp.id, { startDate: value })}
                placeholder="MM/YYYY"
              />
              <FieldInput
                label="End Date"
                value={exp.endDate}
                onChange={(value) => onUpdate(exp.id, { endDate: value })}
                placeholder="MM/YYYY or Present"
                disabled={exp.current}
              />
              <div className="flex items-end">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => onUpdate(exp.id, { current: e.target.checked, endDate: e.target.checked ? "Present" : "" })}
                    className="rounded"
                  />
                  <span className="text-sm">Current Position</span>
                </label>
              </div>
            </div>
            <FieldInput
              label="Location (Optional)"
              value={exp.location || ""}
              onChange={(value) => onUpdate(exp.id, { location: value })}
              placeholder="City, State"
            />
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Responsibilities (one per line)
              </label>
              <Textarea
                value={exp.responsibilities.join("\n")}
                onChange={(e) =>
                  onUpdate(exp.id, {
                    responsibilities: e.target.value.split("\n").filter((line) => line.trim()),
                  })
                }
                rows={4}
                placeholder="• Led development of new features&#10;• Improved system performance by 30%"
              />
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Achievements (Optional, one per line)
              </label>
              <Textarea
                value={exp.achievements?.join("\n") || ""}
                onChange={(e) =>
                  onUpdate(exp.id, {
                    achievements: e.target.value.split("\n").filter((line) => line.trim()),
                  })
                }
                rows={3}
                placeholder="• Awarded Employee of the Year&#10;• Increased revenue by 25%"
              />
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={onAdd} className="w-full">
          <Plus size={16} className="mr-2" />
          Add Work Experience
        </Button>
      </div>
    </SectionEditor>
  );
}

import Textarea from "@/components/ui/Textarea";

interface EducationEditorProps {
  education: Education[];
  onAdd: () => void;
  onUpdate: (id: string, edu: Partial<Education>) => void;
  onRemove: (id: string) => void;
}

export function EducationEditor({
  education,
  onAdd,
  onUpdate,
  onRemove,
}: EducationEditorProps) {
  return (
    <SectionEditor title="Education">
      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-semibold">Education #{education.indexOf(edu) + 1}</h4>
              <Button variant="ghost" size="sm" onClick={() => onRemove(edu.id)}>
                <Trash2 size={16} />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
              <FieldInput
                label="Degree"
                value={edu.degree}
                onChange={(value) => onUpdate(edu.id, { degree: value })}
                placeholder="Bachelor of Science"
              />
              <FieldInput
                label="Field of Study"
                value={edu.field}
                onChange={(value) => onUpdate(edu.id, { field: value })}
                placeholder="Computer Science"
              />
            </div>
            <FieldInput
              label="Institution"
              value={edu.institution}
              onChange={(value) => onUpdate(edu.id, { institution: value })}
              placeholder="University Name"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
              <FieldInput
                label="Start Date"
                value={edu.startDate}
                onChange={(value) => onUpdate(edu.id, { startDate: value })}
                placeholder="MM/YYYY"
              />
              <FieldInput
                label="End Date"
                value={edu.endDate}
                onChange={(value) => onUpdate(edu.id, { endDate: value })}
                placeholder="MM/YYYY"
              />
              <FieldInput
                label="GPA (Optional)"
                value={edu.gpa || ""}
                onChange={(value) => onUpdate(edu.id, { gpa: value })}
                placeholder="3.8"
              />
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={onAdd} className="w-full">
          <Plus size={16} className="mr-2" />
          Add Education
        </Button>
      </div>
    </SectionEditor>
  );
}

interface SkillsEditorProps {
  skills: Skill[];
  onAdd: () => void;
  onUpdate: (id: string, skill: Partial<Skill>) => void;
  onRemove: (id: string) => void;
}

export function SkillsEditor({ skills, onAdd, onUpdate, onRemove }: SkillsEditorProps) {
  return (
    <SectionEditor title="Skills">
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 bg-gray-50">
            <FieldInput
              label=""
              value={skill.name}
              onChange={(value) => onUpdate(skill.id, { name: value })}
              placeholder="Skill name"
              className="flex-1"
            />
            <select
              value={skill.category}
              onChange={(e) => onUpdate(skill.id, { category: e.target.value as Skill["category"] })}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="technical">Technical</option>
              <option value="soft">Soft</option>
              <option value="language">Language</option>
              <option value="other">Other</option>
            </select>
            <Button variant="ghost" size="sm" onClick={() => onRemove(skill.id)}>
              <Trash2 size={16} />
            </Button>
          </div>
        ))}
        <Button variant="outline" onClick={onAdd} className="w-full">
          <Plus size={16} className="mr-2" />
          Add Skill
        </Button>
      </div>
    </SectionEditor>
  );
}

