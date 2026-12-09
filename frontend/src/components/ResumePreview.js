import { forwardRef } from 'react';

const ResumePreview = forwardRef(({ resume }, ref) => {
  const { personalInfo: pi, education, skills, projects, experience, certifications } = resume;

  return (
    <div className="resume-preview" ref={ref}>
      <div className="preview-header">
        <h1>{pi?.fullName || 'Your Name'}</h1>
        <div className="preview-contact">
          {pi?.email && <span>{pi.email}</span>}
          {pi?.phone && <span>{pi.phone}</span>}
          {pi?.address && <span>{pi.address}</span>}
        </div>
        <div className="preview-links">
          {pi?.linkedin && <a href={pi.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {pi?.github && <a href={pi.github} target="_blank" rel="noreferrer">GitHub</a>}
          {pi?.portfolio && <a href={pi.portfolio} target="_blank" rel="noreferrer">Portfolio</a>}
        </div>
      </div>

      {education?.length > 0 && (
        <section>
          <h2 className="section-title">Education</h2>
          {education.map((e, i) => (
            <div key={i} className="preview-item">
              <div className="item-row">
                <strong>{e.institution}</strong>
                <span>{e.startYear}{e.startYear && e.endYear ? ' - ' : ''}{e.endYear}</span>
              </div>
              <div>{e.degree}{e.branch ? `, ${e.branch}` : ''}{e.cgpa ? ` | CGPA: ${e.cgpa}` : ''}</div>
            </div>
          ))}
        </section>
      )}

      {skills?.length > 0 && (
        <section>
          <h2 className="section-title">Skills</h2>
          <div className="preview-skills">{skills.join(' • ')}</div>
        </section>
      )}

      {projects?.length > 0 && (
        <section>
          <h2 className="section-title">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="preview-item">
              <div className="item-row">
                <strong>{p.name}</strong>
                {p.githubLink && <a href={p.githubLink} target="_blank" rel="noreferrer">GitHub</a>}
              </div>
              {p.technologies && <div className="tech-tags">{p.technologies}</div>}
              {p.description && <p>{p.description}</p>}
            </div>
          ))}
        </section>
      )}

      {experience?.length > 0 && (
        <section>
          <h2 className="section-title">Experience</h2>
          {experience.map((e, i) => (
            <div key={i} className="preview-item">
              <div className="item-row">
                <strong>{e.company}</strong>
                <span>{e.duration}</span>
              </div>
              <div>{e.role}</div>
              {e.description && <p>{e.description}</p>}
            </div>
          ))}
        </section>
      )}

      {certifications?.length > 0 && (
        <section>
          <h2 className="section-title">Certifications</h2>
          {certifications.map((c, i) => (
            <div key={i} className="preview-item">
              <div className="item-row">
                <strong>{c.name}</strong>
                <span>{c.year}</span>
              </div>
              <div>{c.provider}</div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
});

export default ResumePreview;
