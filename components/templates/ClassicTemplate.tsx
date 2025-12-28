"use client";

import type { Resume } from "@/lib/types/resume";

interface ClassicTemplateProps {
  resume: Resume;
}

export default function ClassicTemplate({ resume }: ClassicTemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, certifications, projects, awards } = resume;

  return (
    <div className="bg-white text-black p-8 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif", fontSize: "11pt" }}>
      {/* Header */}
      <header className="mb-6 text-center border-b-2 border-gray-800 pb-4">
        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <div className="text-sm space-x-4">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.location && <span>| {personalInfo.location}</span>}
        </div>
        <div className="text-sm mt-2 space-x-4">
          {personalInfo.linkedIn && <span>LinkedIn: {personalInfo.linkedIn}</span>}
          {personalInfo.portfolio && <span>| Portfolio: {personalInfo.portfolio}</span>}
          {personalInfo.github && <span>| GitHub: {personalInfo.github}</span>}
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-2 uppercase border-b border-gray-400 pb-1">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Work Experience */}
      {workExperience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1">
            Work Experience
          </h2>
          <div className="space-y-4">
            {workExperience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-base">{exp.position}</h3>
                    <p className="text-sm font-semibold">{exp.company}</p>
                    {exp.location && <p className="text-xs text-gray-600">{exp.location}</p>}
                  </div>
                  <div className="text-sm text-right">
                    <span>{exp.startDate}</span> - <span>{exp.current ? "Present" : exp.endDate}</span>
                  </div>
                </div>
                {exp.responsibilities.length > 0 && (
                  <ul className="list-disc list-inside text-sm ml-4 space-y-1">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                )}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs font-semibold mb-1">Key Achievements:</p>
                    <ul className="list-disc list-inside text-sm ml-4 space-y-1">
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
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-base">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm font-semibold">{edu.institution}</p>
                    {edu.location && <p className="text-xs text-gray-600">{edu.location}</p>}
                    {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
                    {edu.honors && edu.honors.length > 0 && (
                      <p className="text-xs">Honors: {edu.honors.join(", ")}</p>
                    )}
                  </div>
                  <div className="text-sm">
                    <span>{edu.startDate}</span> - <span>{edu.endDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1">
            Skills
          </h2>
          <div className="text-sm">
            {["technical", "soft", "language", "other"].map((category) => {
              const categorySkills = skills.filter((s) => s.category === category);
              if (categorySkills.length === 0) return null;
              return (
                <div key={category} className="mb-2">
                  <span className="font-semibold capitalize">{category}: </span>
                  <span>{categorySkills.map((s) => s.name).join(", ")}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1">
            Certifications
          </h2>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id} className="text-sm">
                <span className="font-semibold">{cert.name}</span>
                {cert.issuer && <span> - {cert.issuer}</span>}
                {cert.date && <span> ({cert.date})</span>}
                {cert.credentialId && <span> - Credential ID: {cert.credentialId}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="mb-3">
                <h3 className="font-bold text-base">{project.name}</h3>
                <p className="text-sm mb-1">{project.description}</p>
                {project.technologies.length > 0 && (
                  <p className="text-xs text-gray-600">Technologies: {project.technologies.join(", ")}</p>
                )}
                {(project.url || project.githubUrl) && (
                  <p className="text-xs">
                    {project.url && <span>URL: {project.url}</span>}
                    {project.url && project.githubUrl && <span> | </span>}
                    {project.githubUrl && <span>GitHub: {project.githubUrl}</span>}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Awards */}
      {awards.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1">
            Awards & Achievements
          </h2>
          <div className="space-y-2">
            {awards.map((award) => (
              <div key={award.id} className="text-sm">
                <span className="font-semibold">{award.title}</span>
                {award.issuer && <span> - {award.issuer}</span>}
                {award.date && <span> ({award.date})</span>}
                {award.description && <p className="text-xs ml-4">{award.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

