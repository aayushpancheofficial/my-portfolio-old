import React, { useEffect } from 'react';
// @ts-ignore
import { initResume } from '../utils/resumeLogic';

const Resume: React.FC = () => {
  useEffect(() => {
    initResume();
  }, []);

  return (
    <div className="resume-container">
        <div className="resume-header">
            <h1 className="section-title">Resume</h1>
            <p className="resume-subtitle">View and download my professional resume.</p>
            <div className="resume-actions">
                <a href="#" id="downloadResume" className="download-btn" target="_blank" rel="noreferrer">
                    <i className="ph ph-download-simple"></i> Download PDF
                </a>
            </div>
        </div>

        <div className="resume-viewer-card">
            <div className="viewer-glass">
                <div className="viewer-header">
                    <div className="viewer-dots">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="viewer-title">resume.pdf</div>
                </div>
                <div className="viewer-content">
                    <iframe id="resumeIframe" src="about:blank" width="100%" height="800px" frameBorder="0" allow="autoplay"></iframe>
                </div>
            </div>
        </div>
    </div>
  );
}

export default Resume;