import React, { useState } from 'react';
import { CaretLeft, CaretRight, PlayCircle } from '@phosphor-icons/react';

const aboutData = {
  about: {
    title: "Hi, I'm Aayush",
    subtitle: "from Rampur, Chhattisgarh.",
    desc: "Hi, I'm Aayush, born in the small village of Rampur, Khairagarh-Chhuikhadan-Gandai, Chhattisgarh. Currently, I'm pursuing my B.Tech degree from SSIPMT College, Raipur. I'm a hardworking and passionate learner interested in AI, technology, problem-solving and web development. I enjoy creating cool animated websites while continuously learning and improving my skills to create meaningful digital experiences.",
    img: "/images/abot-pic.png"
  },
  school: {
    title: "Sushila H.S. School",
    subtitle: "KCG, Chhattisgarh",
    desc: "I completed my early schooling at Sushila Higher Secondary School, where I developed a strong foundation in science and mathematics. This environment fostered my curiosity for technology and problem-solving.",
    img: "/images/school.png"
  },
  college: {
    title: "SSIPMT Raipur",
    subtitle: "B.Tech in Artificial Intelligence",
    desc: "I am currently pursuing my Bachelor of Technology in Artificial Intelligence and Machine Learning at Shri Shankaracharya Institute of Professional Management and Technology, Raipur.",
    img: "/images/college.png"
  },
  current: {
    title: "Current Goals",
    subtitle: "Web Dev & Open Source",
    desc: "My primary focus right now is mastering full-stack web development (React, Node.js, Next.js) and contributing to open-source projects. I'm also exploring Web3 and advanced animation libraries.",
    img: "/images/goals.png"
  }
};

const keys = Object.keys(aboutData) as Array<keyof typeof aboutData>;

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof aboutData>('about');
  const [isFading, setIsFading] = useState(false);

  const handleTabChange = (key: keyof typeof aboutData) => {
    if (key === activeTab || isFading) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveTab(key);
      setIsFading(false);
    }, 300);
  };

  const handleNext = () => {
    const currentIndex = keys.indexOf(activeTab);
    const nextIndex = (currentIndex + 1) % keys.length;
    handleTabChange(keys[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = keys.indexOf(activeTab);
    const prevIndex = (currentIndex - 1 + keys.length) % keys.length;
    handleTabChange(keys[prevIndex]);
  };

  const data = aboutData[activeTab];

  return (
    <section className="about-section hidden-scroll-up" id="about">
      <div className="content-wrapper">
        <h2 className="section-title">About Me</h2>
        <div className="about-section-container">
          <div className="section-hero">
            <button className="about-nav-btn prev-btn" onClick={handlePrev}><CaretLeft /></button>
            <button className="about-nav-btn next-btn" onClick={handleNext}><CaretRight /></button>
            <div className="section-overlay"></div>
            <div className="section-image-wrapper">
              <img 
                src={data.img} 
                alt={data.title} 
                style={{ opacity: isFading ? 0 : 1, transition: 'opacity 0.3s ease' }} 
              />
            </div>
            <div className="section-content" style={{ opacity: isFading ? 0 : 1, transition: 'opacity 0.3s ease' }}>
              <h2>{data.title}</h2>
              <h3 className="accent-text">{data.subtitle}</h3>
              <div>
                <p>{data.desc}</p>
              </div>
            </div>
          </div>
          <div className="section-thumbnails">
            <div className={`thumb-card ${activeTab === 'about' ? 'active' : ''}`} onClick={() => handleTabChange('about')}>
              <img src="/images/abot-pic.png" alt="About Me" />
              <div className="thumb-label">01 About Me</div>
              <div className="play-icon"><PlayCircle /></div>
            </div>
            <div className={`thumb-card ${activeTab === 'school' ? 'active' : ''}`} onClick={() => handleTabChange('school')}>
              <img src="/images/school.png" alt="Schooling" />
              <div className="thumb-label">02 Schooling</div>
              <div className="play-icon"><PlayCircle /></div>
            </div>
            <div className={`thumb-card ${activeTab === 'college' ? 'active' : ''}`} onClick={() => handleTabChange('college')}>
              <img src="/images/college.png" alt="College" />
              <div className="thumb-label">03 College</div>
              <div className="play-icon"><PlayCircle /></div>
            </div>
            <div className={`thumb-card ${activeTab === 'current' ? 'active' : ''}`} onClick={() => handleTabChange('current')}>
              <img src="/images/goals.png" alt="Current" />
              <div className="thumb-label">04 Current Goal</div>
              <div className="play-icon"><PlayCircle /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
