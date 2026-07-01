import React from 'react';
import { personalInfo } from '../data';
import { Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero-section section" id="home">
      <div className="container hero-container">
        <div className="hero-content scroll-reveal">
          <p className="greeting">Hi, I'm</p>
          <h1 className="hero-title">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>
          <h2 className="hero-subtitle">{personalInfo.role}</h2>
          <p className="hero-description">{personalInfo.about}</p>
          
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="social-icon">
              <FaGithub size={24} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="social-icon">
              <FaLinkedin size={24} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-icon">
              <Mail size={24} />
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper scroll-reveal delay-200">
          <div className="hero-image-glow"></div>
          {/* Placeholder for actual image. Using an abstract placeholder or a tech graphic */}
          <div className="hero-image glass">
            <div className="code-snippet">
              <pre>
                <code>
{`const developer = {
  name: "Hameed",
  skills: ["React", "AI/ML", "Node.js"],
  status: "Building the future..."
};`}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
