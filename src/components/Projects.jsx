import React from 'react';
import { projects } from '../data';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <h2 className="section-title scroll-reveal">Featured Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className={`project-card glass scroll-reveal delay-${(index + 1) * 100}`}>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <h4 className="project-subtitle gradient-text">{project.subtitle}</h4>
                <p className="project-description">{project.description}</p>
                
                <div className="project-links">
                  {project.links.code && (
                    <a href={project.links.code} target="_blank" rel="noreferrer" className="btn btn-secondary">
                      <FaGithub size={18} /> Code
                    </a>
                  )}
                  {project.links.website && (
                    <a href={project.links.website} target="_blank" rel="noreferrer" className="btn btn-primary">
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
