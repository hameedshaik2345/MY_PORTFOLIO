import React from 'react';
import { experience } from '../data';
import { Briefcase, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Experience = () => {
  return (
    <section className="experience-section section" id="experience">
      <div className="container">
        <h2 className="section-title scroll-reveal">Experience</h2>
        
        <div className="experience-list">
          {experience.map((exp, index) => (
            <div key={index} className="experience-card glass scroll-reveal delay-200">
              <div className="exp-header">
                <div className="exp-title-group">
                  <Briefcase className="exp-icon" size={24} />
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company gradient-text">{exp.company}</h4>
                  </div>
                </div>
                <div className="exp-meta">
                  <span className="exp-duration">{exp.duration}</span>
                </div>
              </div>
              <div className="exp-project">
                <strong>Project:</strong> {exp.project}
              </div>
              <ul className="exp-details">
                {exp.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
              {exp.links && (
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  {exp.links.code && (
                    <a href={exp.links.code} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                      <FaGithub size={16} /> Code
                    </a>
                  )}
                  {exp.links.website && (
                    <a href={exp.links.website} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
