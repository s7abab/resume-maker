"use client";

import type { Resume } from "@/lib/types/resume";

interface ModernTemplateProps {
  resume: Resume;
}

export default function ModernTemplate({ resume }: ModernTemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, certifications, projects, awards } = resume;

  return (
    <div className="bg-white text-black p-8 max-w-4xl mx-auto" style={{ fontFamily: "Calibri, sans-serif", fontSize: "11pt" }}>
      {/* Header with Sidebar Layout */}
      <div className="flex border-b-2 border-gray-800 pb-4 mb-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "Calibri, sans-serif" }}>
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-sm space-y-1">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </div>
        <div className="text-sm text-right space-y-1">
          {personalInfo.linkedIn && <div>{personalInfo.linkedIn}</div>}
          {personalInfo.portfolio && <div>{personalInfo.portfolio}</div>}
          {personalInfo.github && <div>{personalInfo.github}</div>}
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase tracking-wide">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Main Content - Two Column Layout */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Work Experience */}
          {workExperience.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
                Work Experience
              </h2>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id} className="mb-4">
                    <div className="mb-1">
                      <h3 className="font-bold text-base">{exp.position}</h3>
                      <p className="text-sm font-semibold">{exp.company}</p>
                      <p className="text-xs text-gray-600">
                        {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                        {exp.location && ` | ${exp.location}`}
                      </p>
                    </div>
                    {exp.responsibilities.length > 0 && (
                      <ul className="list-disc list-inside text-sm ml-2 space-y-1">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx}>{resp}</li>
                        ))}
                      </ul>
                    )}
                    {exp.achievements && exp.achievements.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold mb-1">Achievements:</p>
                        <ul className="list-disc list-inside text-sm ml-2 space-y-1">
                          {exp.achievements.map((ach, idx) => (
                            <li key={idx}>{ach}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="mb-3">
                    <h3 className="font-bold text-base">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm font-semibold">{edu.institution}</p>
                    <p className="text-xs text-gray-600">
                      {edu.startDate} - {edu.endDate}
                      {edu.location && ` | ${edu.location}`}
                    </p>
                    {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
                    {edu.honors && edu.honors.length > 0 && (
                      <p className="text-xs">Honors: {edu.honors.join(", ")}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
                Projects
              </h2>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id} className="mb-3">
                    <h3 className="font-bold text-base">{project.name}</h3>
                    <p className="text-sm mb-1">{project.description}</p>
                    {project.technologies.length > 0 && (
                      <p className="text-xs text-gray-600">Tech: {project.technologies.join(", ")}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="col-span-1 space-y-6">
          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
                Skills
              </h2>
              <div className="text-sm space-y-3">
                {["technical", "soft", "language", "other"].map((category) => {
                  const categorySkills = skills.filter((s) => s.category === category);
                  if (categorySkills.length === 0) return null;
                  return (
                    <div key={category}>
                      <p className="font-semibold capitalize text-xs mb-1">{category}</p>
                      <p className="text-xs">{categorySkills.map((s) => s.name).join(", ")}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
                Certifications
              </h2>
              <div className="space-y-2 text-sm">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <p className="font-semibold text-xs">{cert.name}</p>
                    <p className="text-xs text-gray-600">{cert.issuer}</p>
                    {cert.date && <p className="text-xs text-gray-600">{cert.date}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Awards */}
          {awards.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
                Awards
              </h2>
              <div className="space-y-2 text-sm">
                {awards.map((award) => (
                  <div key={award.id}>
                    <p className="font-semibold text-xs">{award.title}</p>
                    <p className="text-xs text-gray-600">{award.issuer}</p>
                    {award.date && <p className="text-xs text-gray-600">{award.date}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

