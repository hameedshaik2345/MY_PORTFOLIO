import React from 'react';
import { personalInfo } from '../data';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <p className="copyright">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        <div className="footer-links">
          <a href={personalInfo.github} target="_blank" rel="noreferrer">Github</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
