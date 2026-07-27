import React from 'react';

const Skills: React.FC = () => {
  return (
    <section className="skills-section hidden-scroll-up" id="skills">
      <div className="content-wrapper">
        <div className="skills-header">
          <h2 className="section-title">Skills</h2>
          <p className="skills-subtitle">My arsenal of execution.</p>
        </div>
        <div className="skills-visual-container">
          <div className="glow-beam"></div>
          <div className="skills-cloud">
            <div className="skill-pill" style={{ '--i': 1 } as React.CSSProperties}><i className="devicon-c-plain colored"></i><span>C</span></div>
            <div className="skill-pill" style={{ '--i': 2 } as React.CSSProperties}><i className="devicon-cplusplus-plain colored"></i><span>C++</span></div>
            <div className="skill-pill" style={{ '--i': 4 } as React.CSSProperties}><i className="devicon-python-plain colored"></i><span>Python</span></div>
            <div className="skill-pill" style={{ '--i': 5 } as React.CSSProperties}><i className="devicon-html5-plain colored"></i><span>HTML</span></div>
            <div className="skill-pill" style={{ '--i': 6 } as React.CSSProperties}><i className="devicon-css3-plain colored"></i><span>CSS</span></div>
            <div className="skill-pill" style={{ '--i': 7 } as React.CSSProperties}><i className="devicon-javascript-plain colored"></i><span>JavaScript</span></div>
            <div className="skill-pill" style={{ '--i': 8 } as React.CSSProperties}><i className="devicon-react-original colored"></i><span>React</span></div>
            <div className="skill-pill" style={{ '--i': 10 } as React.CSSProperties}><i className="devicon-git-plain colored"></i><span>Git</span></div>
            <div className="skill-pill" style={{ '--i': 11 } as React.CSSProperties}><i className="devicon-github-original"></i><span>GitHub</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
