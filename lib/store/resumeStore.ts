import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Resume, TemplateId, PersonalInfo, WorkExperience, Education, Skill, Certification, Project, Award } from "@/lib/types/resume";

interface ResumeStore {
  currentResume: Resume | null;
  selectedTemplate: TemplateId;
  resumes: Resume[];
  
  // Actions
  setCurrentResume: (resume: Resume | null) => void;
  setSelectedTemplate: (template: TemplateId) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  addWorkExperience: (experience: WorkExperience) => void;
  updateWorkExperience: (id: string, experience: Partial<WorkExperience>) => void;
  removeWorkExperience: (id: string) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addCertification: (cert: Certification) => void;
  updateCertification: (id: string, cert: Partial<Certification>) => void;
  removeCertification: (id: string) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addAward: (award: Award) => void;
  updateAward: (id: string, award: Partial<Award>) => void;
  removeAward: (id: string) => void;
  createNewResume: () => void;
  saveResume: () => void;
  deleteResume: (id: string) => void;
  loadResume: (id: string) => void;
}

const createEmptyResume = (): Resume => {
  const now = new Date().toISOString();
  return {
    id: `resume-${Date.now()}`,
    name: "Untitled Resume",
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
    },
    summary: "",
    workExperience: [],
    education: [],
    skills: [],
    certifications: [],
    projects: [],
    awards: [],
    createdAt: now,
    updatedAt: now,
  };
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      currentResume: null,
      selectedTemplate: "classic",
      resumes: [],

      setCurrentResume: (resume) => set({ currentResume: resume }),

      setSelectedTemplate: (template) => set({ selectedTemplate: template }),

      updatePersonalInfo: (info) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              personalInfo: { ...state.currentResume.personalInfo, ...info },
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateSummary: (summary) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              summary,
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      addWorkExperience: (experience) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              workExperience: [...state.currentResume.workExperience, experience],
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateWorkExperience: (id, experience) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              workExperience: state.currentResume.workExperience.map((exp) =>
                exp.id === id ? { ...exp, ...experience } : exp
              ),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      removeWorkExperience: (id) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              workExperience: state.currentResume.workExperience.filter((exp) => exp.id !== id),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      addEducation: (education) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              education: [...state.currentResume.education, education],
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateEducation: (id, education) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              education: state.currentResume.education.map((edu) =>
                edu.id === id ? { ...edu, ...education } : edu
              ),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      removeEducation: (id) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              education: state.currentResume.education.filter((edu) => edu.id !== id),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      addSkill: (skill) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              skills: [...state.currentResume.skills, skill],
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateSkill: (id, skill) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              skills: state.currentResume.skills.map((s) =>
                s.id === id ? { ...s, ...skill } : s
              ),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      removeSkill: (id) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              skills: state.currentResume.skills.filter((s) => s.id !== id),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      addCertification: (cert) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              certifications: [...state.currentResume.certifications, cert],
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateCertification: (id, cert) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              certifications: state.currentResume.certifications.map((c) =>
                c.id === id ? { ...c, ...cert } : c
              ),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      removeCertification: (id) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              certifications: state.currentResume.certifications.filter((c) => c.id !== id),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      addProject: (project) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              projects: [...state.currentResume.projects, project],
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateProject: (id, project) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              projects: state.currentResume.projects.map((p) =>
                p.id === id ? { ...p, ...project } : p
              ),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      removeProject: (id) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              projects: state.currentResume.projects.filter((p) => p.id !== id),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      addAward: (award) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              awards: [...state.currentResume.awards, award],
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      updateAward: (id, award) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              awards: state.currentResume.awards.map((a) =>
                a.id === id ? { ...a, ...award } : a
              ),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      removeAward: (id) => {
        const state = get();
        if (state.currentResume) {
          set({
            currentResume: {
              ...state.currentResume,
              awards: state.currentResume.awards.filter((a) => a.id !== id),
              updatedAt: new Date().toISOString(),
            },
          });
        }
      },

      createNewResume: () => {
        const newResume = createEmptyResume();
        set({
          currentResume: newResume,
          resumes: [...get().resumes, newResume],
        });
      },

      saveResume: () => {
        const state = get();
        if (state.currentResume) {
          const existingIndex = state.resumes.findIndex((r) => r.id === state.currentResume!.id);
          const updatedResumes = existingIndex >= 0
            ? state.resumes.map((r) => (r.id === state.currentResume!.id ? state.currentResume! : r))
            : [...state.resumes, state.currentResume];
          
          set({
            resumes: updatedResumes,
            currentResume: state.currentResume,
          });
        }
      },

      deleteResume: (id) => {
        const state = get();
        set({
          resumes: state.resumes.filter((r) => r.id !== id),
          currentResume: state.currentResume?.id === id ? null : state.currentResume,
        });
      },

      loadResume: (id) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === id);
        if (resume) {
          set({ currentResume: resume });
        }
      },
    }),
    {
      name: "resume-storage",
      partialize: (state) => ({
        currentResume: state.currentResume,
        selectedTemplate: state.selectedTemplate,
        resumes: state.resumes,
      }),
    }
  )
);

