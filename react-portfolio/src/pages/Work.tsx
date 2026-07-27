import React, { useState } from 'react';

const Work: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'PlantVerse Ecommerce',
      category: 'Full Stack',
      description: 'A complete e-commerce platform for plant enthusiasts with cart, checkout, and admin dashboard.',
      image: '/images/plantverse_anime_thumbnail_1784054019377.png',
      link: '#',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Enterprise ERP',
      category: 'Full Stack',
      description: 'Robust enterprise resource planning software featuring real-time analytics and inventory tracking.',
      image: '/images/erp_anime_thumbnail_1784054074221.png',
      link: '#',
      tech: ['Next.js', 'PostgreSQL', 'Tailwind']
    },
    {
      id: 3,
      title: 'AI Companion Pet',
      category: 'AI & Animation',
      description: 'An interactive virtual pet assistant powered by AI that lives on your desktop screen.',
      image: '/images/ai_anime_thumbnail_1784054049142.png',
      link: '#',
      tech: ['JavaScript', 'HTML5 Canvas', 'OpenAI']
    },
    {
      id: 4,
      title: 'Dynamic Weather App',
      category: 'Frontend',
      description: 'A beautiful, fully animated weather application showing real-time atmospheric conditions.',
      image: '/images/weather_anime_thumbnail_1784054038806.png',
      link: '#',
      tech: ['React', 'Framer Motion', 'Weather API']
    }
  ];

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <div className="work-page-container hidden-scroll-up" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '100px' }}>
      <div className="content-wrapper">
        <div className="work-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 className="section-title" style={{ fontSize: '3rem', marginBottom: '10px' }}>My Projects</h1>
          <p className="skills-subtitle" style={{ fontSize: '1.2rem' }}>A collection of my creative and technical works.</p>
        </div>

        <div className="categories-wrapper" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {['All', 'Full Stack', 'Frontend', 'AI & Animation'].map(filter => (
            <button 
              key={filter}
              className={`category-pill ${activeFilter === filter ? 'active' : ''}`} 
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: '8px 20px',
                borderRadius: '30px',
                border: activeFilter === filter ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.1)',
                background: activeFilter === filter ? 'rgba(16, 185, 129, 0.1)' : 'rgba(0,0,0,0.4)',
                color: activeFilter === filter ? '#10b981' : '#fff',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="work-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '30px',
          padding: '20px 0'
        }}>
          {filteredProjects.map((project) => (
            <div key={project.id} className="work-card bento-glass" style={{
              borderRadius: '20px',
              overflow: 'hidden',
              background: 'rgba(10, 12, 18, 0.6)',
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div className="work-card-image" style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.7)', padding: '5px 12px', borderRadius: '15px', fontSize: '0.8rem', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)' }}>
                  {project.category}
                </div>
              </div>
              <div className="work-card-content" style={{ padding: '25px', flex: '1', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#fff' }}>{project.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px', flex: '1' }}>{project.description}</p>
                
                <div className="work-card-tech" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                  {project.tech.map(tech => (
                    <span key={tech} style={{ fontSize: '0.8rem', padding: '4px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', color: '#cbd5e1' }}>{tech}</span>
                  ))}
                </div>
                
                <a href={project.link} className="work-card-btn" style={{
                  display: 'inline-block',
                  textAlign: 'center',
                  padding: '10px 0',
                  width: '100%',
                  background: 'linear-gradient(90deg, #38bdf8, #c084fc)',
                  color: '#fff',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: '600',
                  transition: 'opacity 0.3s ease'
                }}>View Project</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;