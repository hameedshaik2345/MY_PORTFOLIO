import React from 'react';
import { education } from '../data';
import { GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section className="about-section section" id="about">
      <div className="container">
        <h2 className="section-title scroll-reveal">About & Education</h2>
        
        <div className="education-timeline">
          {education.map((edu, index) => (
            <div 
              key={index} 
              className={`timeline-item scroll-reveal delay-${(index + 1) * 100}`}
            >
              <div className="timeline-dot">
                <GraduationCap size={20} />
              </div>
              <div className="timeline-content glass">
                <span className="timeline-duration gradient-text">{edu.duration}</span>
                <h3 className="timeline-degree">{edu.degree}</h3>
                <h4 className="timeline-institution">{edu.institution}</h4>
                {edu.specialization && <p className="timeline-specialization">{edu.specialization}</p>}
                <p className="timeline-score">{edu.score}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
