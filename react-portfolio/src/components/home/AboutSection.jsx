import React, { useState, useEffect, useRef } from 'react';

const aboutData = {
  about: {
    title: "Hi, I'm Aayush",
    subtitle: "from Rampur, Chhattisgarh.",
    desc: "<p>Hi, I'm Aayush, born in the small village of Rampur, Khairagarh-Chhuikhadan-Gandai, Chhattisgarh. Currently, I’m pursuing my B.Tech degree from SSIPMT College, Raipur. I’m a hardworking and passionate learner interested in AI, technology, problem-solving and web development. I enjoy creating cool animated websites while continuously learning and improving my skills to create meaningful digital experiences.</p>",
    img: "/images/abot-pic.png"
  },
  school: {
    title: "Schooling Journey",
    subtitle: "Gandai, Salhewara & Chhuikhadan",
    desc: "<p>I completed 1st to 8th in Gandai, then shifted to my village. Scored 83% in 10th (Govt. School, Salhewara) and 69% in 12th (Govt. School, Chhuikhadan). I also achieved an 83 percentile in JEE Mains.</p>",
    img: "/images/school.png"
  },
  college: {
    title: "College / Degree",
    subtitle: "SSIPMT, Raipur (2022–2028 Batch)",
    desc: "<p>Pursuing B.Tech in Computer Science and Engineering at Shri Shankaracharya Professional Management and Technology (SSIPMT), Raipur. I am focused on learning programming, web development, AI, and frontend engineering. I secured a 7.0 CGPA in my first year.</p>",
    img: "/images/college.png"
  },
  current: {
    title: "Current Goal",
    subtitle: "Full Stack Web Development",
    desc: "<p>Focusing on Full Stack development and UI/UX design.</p>",
    img: "/images/goals.png"
  }
};

const aboutKeys = ['about', 'school', 'college', 'current'];

function AboutSection() {
  const [activeKey, setActiveKey] = useState('about');
  const [isPaused, setIsPaused] = useState(false);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);
  
  const currentData = aboutData[activeKey];

  const startAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setActiveKey(prev => {
        const nextIndex = (aboutKeys.indexOf(prev) + 1) % aboutKeys.length;
        triggerAnimation();
        return aboutKeys[nextIndex];
      });
    }, 5000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const triggerAnimation = () => {
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false);
    }, 300);
  };

  const handleTabClick = (key) => {
    if (key !== activeKey) {
      triggerAnimation();
      setActiveKey(key);
      startAutoPlay();
    }
  };

  const pauseHandler = () => setIsPaused(true);
  const resumeHandler = () => setIsPaused(false);

  return (
    <section className="about-section-container hidden-scroll-up" id="about">
      <div className="section-hero">
        <div className="section-overlay"></div>
        <div className="section-image-wrapper">
          <img 
            src={currentData.img} 
            alt="About Me Image" 
            style={{ opacity: animating ? 0 : 1, transition: 'opacity 0.3s ease' }} 
          />
        </div>
        <div className={`section-content ${animating ? '' : 'animating'}`} style={{
          opacity: animating ? 0.3 : 1,
          transform: animating ? 'translateY(10px)' : 'translateY(0)',
          transition: 'all 0.3s ease'
        }}>
          <h2>{currentData.title}</h2>
          <h3 className="accent-text">{currentData.subtitle}</h3>
          <div dangerouslySetInnerHTML={{ __html: currentData.desc }}></div>
        </div>
      </div>
      <div className="section-thumbnails">
        {[
          { key: 'about', img: '/images/abot-pic.png', label: '01 About Me' },
          { key: 'school', img: '/images/school.png', label: '02 Schooling' },
          { key: 'college', img: '/images/college.png', label: '03 College' },
          { key: 'current', img: '/images/goals.png', label: '04 Current Goal' }
        ].map(thumb => (
          <div 
            key={thumb.key}
            className={`thumb-card ${activeKey === thumb.key ? 'active' : ''}`}
            onClick={() => handleTabClick(thumb.key)}
            onMouseDown={pauseHandler}
            onTouchStart={pauseHandler}
            onMouseUp={resumeHandler}
            onTouchEnd={resumeHandler}
            onMouseLeave={resumeHandler}
          >
            <img src={thumb.img} alt={thumb.label} />
            <div className="thumb-label">{thumb.label}</div>
            <div className="play-icon"><i className="ph ph-play-circle"></i></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutSection;
