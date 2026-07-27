import React from 'react';

function Footer() {
  return (
    <footer className="clean-footer">
      <div className="footer-content-simple">
        <div className="footer-left-simple">
          <p>&copy; 2026 Aayush Panche. All Rights Reserved.</p>
          <div className="visitor-counter" id="visitor-count">
            Loading visitor count...
          </div>
        </div>
        <div className="footer-right-simple">
          <button id="open-contact-btn" className="connect-btn">Connect Me</button>
          <a href="mailto:aayushpancheofficial@gmail.com">Mail</a>
          <a href="https://github.com/aayushpancheofficial" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/aayushpanche2005" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
