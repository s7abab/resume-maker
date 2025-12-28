"use client";

import { useEffect } from "react";
import { useResumeStore } from "@/lib/store/resumeStore";
import { SectionEditor, WorkExperienceEditor, EducationEditor, SkillsEditor } from "./SectionEditor";
import FieldInput from "./FieldInput";
import PreviewPanel from "./PreviewPanel";
import Button from "@/components/ui/Button";
import { Plus, Trash2 } from "lucide-react";
import type { Certification, Project, Award } from "@/lib/types/resume";

export default function ResumeEditor() {
  const {
    currentResume,
    createNewResume,
    updatePersonalInfo,
    updateSummary,
    addWorkExperience,
    updateWorkExperience,
    removeWorkExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addCertification,
    updateCertification,
    removeCertification,
    addProject,
    updateProject,
    removeProject,
    addAward,
    updateAward,
    removeAward,
  } = useResumeStore();

  useEffect(() => {
    if (!currentResume) {
      createNewResume();
    }
  }, [currentResume, createNewResume]);

  if (!currentResume) {
    return <div>Loading...</div>;
  }

  const handleAddWorkExperience = () => {
    addWorkExperience({
      id: `exp-${Date.now()}`,
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      responsibilities: [],
    });
  };

  const handleAddEducation = () => {
    addEducation({
      id: `edu-${Date.now()}`,
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
    });
  };

  const handleAddSkill = () => {
    addSkill({
      id: `skill-${Date.now()}`,
      name: "",
      category: "technical",
    });
  };

  const handleAddCertification = () => {
    addCertification({
      id: `cert-${Date.now()}`,
      name: "",
      issuer: "",
      date: "",
    });
  };

  const handleAddProject = () => {
    addProject({
      id: `proj-${Date.now()}`,
      name: "",
      description: "",
      technologies: [],
    });
  };

  const handleAddAward = () => {
    addAward({
      id: `award-${Date.now()}`,
      title: "",
      issuer: "",
      date: "",
    });
  };

  return (
    <div className="flex flex-col lg:flex-row h-full">
      {/* Editor Panel */}
      <div className="w-full lg:w-1/2 border-r border-gray-300 overflow-y-auto bg-white">
        <div className="p-6 space-y-4">
          <h1 className="text-2xl font-bold mb-6">Resume Editor</h1>

          {/* Personal Information */}
          <SectionEditor title="Personal Information">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <FieldInput
                label="First Name"
                value={currentResume.personalInfo.firstName}
                onChange={(value) => updatePersonalInfo({ firstName: value })}
                placeholder="John"
              />
              <FieldInput
                label="Last Name"
                value={currentResume.personalInfo.lastName}
                onChange={(value) => updatePersonalInfo({ lastName: value })}
                placeholder="Doe"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <FieldInput
                label="Email"
                type="email"
                value={currentResume.personalInfo.email}
                onChange={(value) => updatePersonalInfo({ email: value })}
                placeholder="john.doe@email.com"
              />
              <FieldInput
                label="Phone"
                type="tel"
                value={currentResume.personalInfo.phone}
                onChange={(value) => updatePersonalInfo({ phone: value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <FieldInput
              label="Location"
              value={currentResume.personalInfo.location}
              onChange={(value) => updatePersonalInfo({ location: value })}
              placeholder="City, State, Country"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              <FieldInput
                label="LinkedIn (Optional)"
                type="url"
                value={currentResume.personalInfo.linkedIn || ""}
                onChange={(value) => updatePersonalInfo({ linkedIn: value })}
                placeholder="linkedin.com/in/username"
              />
              <FieldInput
                label="Portfolio (Optional)"
                type="url"
                value={currentResume.personalInfo.portfolio || ""}
                onChange={(value) => updatePersonalInfo({ portfolio: value })}
                placeholder="portfolio.com"
              />
              <FieldInput
                label="GitHub (Optional)"
                type="url"
                value={currentResume.personalInfo.github || ""}
                onChange={(value) => updatePersonalInfo({ github: value })}
                placeholder="github.com/username"
              />
            </div>
          </SectionEditor>

          {/* Professional Summary */}
          <SectionEditor title="Professional Summary">
            <FieldInput
              label="Summary"
              type="textarea"
              value={currentResume.summary}
              onChange={updateSummary}
              placeholder="Write a brief professional summary highlighting your key qualifications and experience..."
              rows={5}
            />
          </SectionEditor>

          {/* Work Experience */}
          <WorkExperienceEditor
            experiences={currentResume.workExperience}
            onAdd={handleAddWorkExperience}
            onUpdate={updateWorkExperience}
            onRemove={removeWorkExperience}
          />

          {/* Education */}
          <EducationEditor
            education={currentResume.education}
            onAdd={handleAddEducation}
            onUpdate={updateEducation}
            onRemove={removeEducation}
          />

          {/* Skills */}
          <SkillsEditor
            skills={currentResume.skills}
            onAdd={handleAddSkill}
            onUpdate={updateSkill}
            onRemove={removeSkill}
          />

          {/* Certifications */}
          <SectionEditor title="Certifications">
            <div className="space-y-4">
              {currentResume.certifications.map((cert) => (
                <div key={cert.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold">Certification #{currentResume.certifications.indexOf(cert) + 1}</h4>
                    <Button variant="ghost" size="sm" onClick={() => removeCertification(cert.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <FieldInput
                      label="Certification Name"
                      value={cert.name}
                      onChange={(value) => updateCertification(cert.id, { name: value })}
                      placeholder="AWS Certified Solutions Architect"
                    />
                    <FieldInput
                      label="Issuer"
                      value={cert.issuer}
                      onChange={(value) => updateCertification(cert.id, { issuer: value })}
                      placeholder="Amazon Web Services"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FieldInput
                      label="Date"
                      value={cert.date}
                      onChange={(value) => updateCertification(cert.id, { date: value })}
                      placeholder="MM/YYYY"
                    />
                    <FieldInput
                      label="Credential ID (Optional)"
                      value={cert.credentialId || ""}
                      onChange={(value) => updateCertification(cert.id, { credentialId: value })}
                      placeholder="ABC123XYZ"
                    />
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={handleAddCertification} className="w-full">
                <Plus size={16} className="mr-2" />
                Add Certification
              </Button>
            </div>
          </SectionEditor>

          {/* Projects */}
          <SectionEditor title="Projects">
            <div className="space-y-4">
              {currentResume.projects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold">Project #{currentResume.projects.indexOf(project) + 1}</h4>
                    <Button variant="ghost" size="sm" onClick={() => removeProject(project.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  <FieldInput
                    label="Project Name"
                    value={project.name}
                    onChange={(value) => updateProject(project.id, { name: value })}
                    placeholder="E-Commerce Platform"
                  />
                  <div className="mt-3">
                    <FieldInput
                      label="Description"
                      type="textarea"
                      value={project.description}
                      onChange={(value) => updateProject(project.id, { description: value })}
                      placeholder="Describe the project and your role..."
                      rows={3}
                    />
                  </div>
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Technologies (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={project.technologies.join(", ")}
                      onChange={(e) =>
                        updateProject(project.id, {
                          technologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="React, Node.js, MongoDB"
                    />
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={handleAddProject} className="w-full">
                <Plus size={16} className="mr-2" />
                Add Project
              </Button>
            </div>
          </SectionEditor>

          {/* Awards */}
          <SectionEditor title="Awards & Achievements">
            <div className="space-y-4">
              {currentResume.awards.map((award) => (
                <div key={award.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold">Award #{currentResume.awards.indexOf(award) + 1}</h4>
                    <Button variant="ghost" size="sm" onClick={() => removeAward(award.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <FieldInput
                      label="Award Title"
                      value={award.title}
                      onChange={(value) => updateAward(award.id, { title: value })}
                      placeholder="Employee of the Year"
                    />
                    <FieldInput
                      label="Issuer"
                      value={award.issuer}
                      onChange={(value) => updateAward(award.id, { issuer: value })}
                      placeholder="Company Name"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FieldInput
                      label="Date"
                      value={award.date}
                      onChange={(value) => updateAward(award.id, { date: value })}
                      placeholder="MM/YYYY"
                    />
                    <FieldInput
                      label="Description (Optional)"
                      value={award.description || ""}
                      onChange={(value) => updateAward(award.id, { description: value })}
                      placeholder="Brief description"
                    />
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={handleAddAward} className="w-full">
                <Plus size={16} className="mr-2" />
                Add Award
              </Button>
            </div>
          </SectionEditor>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="w-full lg:w-1/2 border-t lg:border-t-0 lg:border-l border-gray-300">
        <PreviewPanel />
      </div>
    </div>
  );
}

