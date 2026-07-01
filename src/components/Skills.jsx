import React from 'react';
import { skills } from '../data';
import { Code, Database, Brain, Monitor, Wrench, Trophy } from 'lucide-react';

const Skills = () => {
  const getIcon = (category) => {
    if (category.includes('Programming')) return <Code className="skill-icon" />;
    if (category.includes('Database')) return <Database className="skill-icon" />;
    if (category.includes('AI')) return <Brain className="skill-icon" />;
    if (category.includes('Web')) return <Monitor className="skill-icon" />;
    if (category.includes('Tools')) return <Wrench className="skill-icon" />;
    return <Trophy className="skill-icon" />;
  };

  return (
    <section className="skills-section section" id="skills">
      <div className="container">
        <h2 className="section-title scroll-reveal">Skills & Expertise</h2>
        
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={category} className={`skill-card glass scroll-reveal delay-${(index + 1) * 100}`}>
              <div className="skill-card-header">
                {getIcon(category)}
                <h3 className="skill-category">{category}</h3>
              </div>
              <ul className="skill-list">
                {items.map((skill, i) => (
                  <li key={i} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
