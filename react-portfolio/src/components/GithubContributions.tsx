import React, { useEffect, useState } from 'react';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsData {
  contributions: ContributionDay[];
  total: { [year: string]: number };
}

const levelsMap = {
  0: "#161b22",
  1: "#391954",
  2: "#5b2785",
  3: "#8642cc",
  4: "#b57aff"
};

const GithubContributions: React.FC = () => {
  const [data, setData] = useState<ContributionsData | null>(null);
  const [activeYear, setActiveYear] = useState<number>(new Date().getFullYear());
  const [years, setYears] = useState<number[]>([]);

  useEffect(() => {
    fetch('https://github-contributions-api.jogruber.de/v4/aayushpancheofficial?y=all')
      .then(res => res.json())
      .then((d: ContributionsData) => {
        if (d && d.contributions) {
          setData(d);
          const availableYears = Object.keys(d.total)
            .filter(y => y !== 'lastYear' && y !== '2025')
            .map(Number)
            .sort((a, b) => b - a);
          setYears(availableYears);
          if (!availableYears.includes(activeYear) && availableYears.length > 0) {
            setActiveYear(availableYears[0]);
          }
        }
      })
      .catch(err => console.error('Failed to fetch contributions:', err));
  }, []);

  const renderCalendar = () => {
    if (!data) return null;

    const days = data.contributions.filter(d => d.date.startsWith(activeYear.toString()));
    const blocks = [];

    if (days.length > 0) {
      const firstDate = new Date(days[0].date);
      const emptyDays = firstDate.getDay();
      
      for (let i = 0; i < emptyDays; i++) {
        blocks.push(
          <div 
            key={`empty-${i}`} 
            style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: 'transparent' }} 
          />
        );
      }

      days.forEach(day => {
        blocks.push(
          <div 
            key={day.date}
            title={`${day.count} contributions on ${day.date}`}
            style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '2px', 
              backgroundColor: levelsMap[day.level] || "#161b22" 
            }} 
          />
        );
      });
    }
    return blocks;
  };

  const total = data ? (data.total[activeYear] || 0) : 0;
  
  // Year Progress Logic
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 0, 1);
  const end = new Date(year + 1, 0, 1);
  const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const percent = ((daysPassed / totalDays) * 100).toFixed(1);

  return (
    <section className="github-contribution-section hidden-scroll-up" id="github-graph">
      <div className="content-wrapper">
        <div className="skills-header" style={{ marginTop: '30px' }}>
          <h2 className="section-title">GitHub Contributions</h2>
          <p className="skills-subtitle">My open source journey and code pushes.</p>
        </div>
        <div className="github-stats-board bento-glass" style={{ position: 'relative', borderRadius: '24px', marginTop: '20px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)', background: 'rgba(0, 0, 0, 0.45)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div style={{ position: 'absolute', inset: '0', borderRadius: '24px', padding: '3px', pointerEvents: 'none', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', overflow: 'hidden', zIndex: 0 }}>
            <div style={{ position: 'absolute', inset: '-50%', background: 'conic-gradient(from 0deg, transparent 40%, rgba(16, 185, 129, 0.4) 75%, #10b981 95%, transparent 100%)', animation: 'snakeBorderRotate 4s linear infinite', filter: 'blur(2px)' }}></div>
          </div>
          <div className="stats-board-inner" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '30px', padding: '40px' }}>
            <div className="stats-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
              <div className="stats-highlight">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub Logo" style={{ width: '40px', height: '40px', filter: 'invert(1)' }} />
                  <div>
                    <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', margin: '0', lineHeight: '1' }} id="github-contributions-count">{activeYear === year ? total : 0}</h3>
                    <span style={{ fontSize: '0.9rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Contributions in {year}</span>
                  </div>
                </div>
              </div>
              <div className="year-progress-widget" style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '15px 20px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)', minWidth: '250px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                  <span style={{ color: '#fff', fontWeight: '600', letterSpacing: '1px' }} id="year-progress-label">{year} PROGRESS</span>
                  <span style={{ color: '#10b981', fontWeight: '700' }} id="year-progress-text">{percent}% &bull; DAY {daysPassed}/{totalDays}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: '#1e293b', borderRadius: '10px', overflow: 'hidden' }}>
                  <div id="year-progress-fill" style={{ width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, #059669, #34d399)', borderRadius: '10px', transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
                </div>
              </div>
            </div>
            <div className="calendar-container" style={{ background: 'rgba(0, 0, 0, 0.2)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <div className="calendar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span id="calendar-total" style={{ color: '#e2e8f0', fontSize: '1.1rem', fontWeight: '600' }}>{total} contributions in {activeYear}</span>
                <div className="calendar-years" id="calendar-years" style={{ display: 'flex', gap: '8px' }}>
                  {years.map(y => (
                    <button 
                      key={y} 
                      className="year-btn" 
                      onClick={() => setActiveYear(y)}
                      style={{
                        padding: '5px 15px',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        fontFamily: 'inherit',
                        transition: 'all 0.3s',
                        background: activeYear === y ? '#39225f' : 'transparent',
                        border: activeYear === y ? '1px solid #5b2785' : '1px solid rgba(255,255,255,0.1)',
                        color: activeYear === y ? '#fff' : 'rgba(255,255,255,0.5)'
                      }}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>
              <div className="calendar-wrapper" style={{ overflowX: 'auto', paddingBottom: '10px' }}>
                <div id="calendar-grid" style={{ display: 'grid', gridTemplateRows: 'repeat(7, 12px)', gridAutoFlow: 'column', gap: '4px', minWidth: 'max-content' }}>
                  {renderCalendar()}
                </div>
              </div>
              <div className="calendar-legend" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', marginTop: '15px', fontSize: '0.8rem', color: '#94a3b8' }}>
                <span>Less</span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#161b22' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#391954' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#5b2785' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#8642cc' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#b57aff' }}></div>
                </div>
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GithubContributions;
