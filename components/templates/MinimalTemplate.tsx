"use client";

import type { Resume } from "@/lib/types/resume";

interface MinimalTemplateProps {
  resume: Resume;
}

export default function MinimalTemplate({ resume }: MinimalTemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, certifications, projects, awards } = resume;

  return (
    <div className="bg-white text-black p-10 max-w-4xl mx-auto" style={{ fontFamily: "Times New Roman, serif", fontSize: "12pt" }}>
      {/* Minimal Header */}
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <div className="text-xs space-x-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        {(personalInfo.linkedIn || personalInfo.portfolio || personalInfo.github) && (
          <div className="text-xs mt-2 space-x-3">
            {personalInfo.linkedIn && <span>{personalInfo.linkedIn}</span>}
            {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
            {personalInfo.github && <span>{personalInfo.github}</span>}
          </div>
        )}
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-2 uppercase">
            Professional Summary
          </h2>
          <p className="text-xs leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Work Experience */}
      {workExperience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase">
            Work Experience
          </h2>
          <div className="space-y-4">
            {workExperience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-sm">{exp.position}</h3>
                    <p className="text-xs font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-xs">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </div>
                </div>
                {exp.responsibilities.length > 0 && (
                  <ul className="list-disc list-inside text-xs ml-4 space-y-0.5">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-sm">{edu.degree} in {edu.field}</h3>
                    <p className="text-xs font-semibold">{edu.institution}</p>
                    {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
                  </div>
                  <div className="text-xs">
                    {edu.startDate} - {edu.endDate}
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
          <h2 className="text-base font-bold mb-3 uppercase">
            Skills
          </h2>
          <div className="text-xs">
            {skills.map((skill, idx) => (
              <span key={skill.id}>
                {skill.name}
                {idx < skills.length - 1 && ", "}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase">
            Certifications
          </h2>
          <div className="space-y-2 text-xs">
            {certifications.map((cert) => (
              <div key={cert.id}>
                <span className="font-semibold">{cert.name}</span>
                {cert.issuer && <span> - {cert.issuer}</span>}
                {cert.date && <span> ({cert.date})</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="mb-3">
                <h3 className="font-bold text-sm">{project.name}</h3>
                <p className="text-xs mb-1">{project.description}</p>
                {project.technologies.length > 0 && (
                  <p className="text-xs text-gray-600">{project.technologies.join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Awards */}
      {awards.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase">
            Awards & Achievements
          </h2>
          <div className="space-y-2 text-xs">
            {awards.map((award) => (
              <div key={award.id}>
                <span className="font-semibold">{award.title}</span>
                {award.issuer && <span> - {award.issuer}</span>}
                {award.date && <span> ({award.date})</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

