import React from 'react';
import { LinkedinLogo, GithubLogo, YoutubeLogo, InstagramLogo, EnvelopeSimple, PinterestLogo, TwitterLogo } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="clean-footer">
      <div className="footer-content-simple">
        <div className="footer-left-simple">
          <p>&copy; {new Date().getFullYear()} Aayush Panche. All Rights Reserved.</p>
          <div className="visitor-counter">
            Visitor Count: <span style={{ fontWeight: 'bold' }}>1,337</span>
          </div>
        </div>
        
        <div className="footer-right-simple">
          <div className="footer-links-simple">
            <Link to="/work">Work</Link>
            <Link to="/resume">Resume</Link>
            <Link to="/blog">Blog</Link>
          </div>
          <div className="footer-social-simple">
            <a href="https://www.linkedin.com/in/aayushpanche2005" target="_blank" rel="noreferrer"><LinkedinLogo /></a>
            <a href="https://github.com/aayushpancheofficial" target="_blank" rel="noreferrer"><GithubLogo /></a>
            <a href="https://youtube.com/@analyca5?si=iyAcopOR0A4UPEs9" target="_blank" rel="noreferrer"><YoutubeLogo /></a>
            <a href="https://www.instagram.com/iam_aayush005/" target="_blank" rel="noreferrer"><InstagramLogo /></a>
            <a href="mailto:aayushpanche135@gmail.com"><EnvelopeSimple /></a>
            <a href="https://pin.it/324Leur2D" target="_blank" rel="noreferrer"><PinterestLogo /></a>
            <a href="https://x.com/iam_aayush005" target="_blank" rel="noreferrer"><TwitterLogo /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
