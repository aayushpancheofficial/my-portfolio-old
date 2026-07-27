import React, { useState, useEffect } from 'react';
import { CheckCircle, Plus, Play, Pause, Bell, X, CaretLeft, CaretRight, Quotes } from '@phosphor-icons/react';

const Dashboard: React.FC = () => {
  // Tasks Logic
  const [tasks, setTasks] = useState<{ id: number, text: string, done: boolean }[]>([]);
  const [taskInput, setTaskInput] = useState('');

  const addTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, { id: Date.now(), text: taskInput.trim(), done: false }]);
      setTaskInput('');
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const clearTasks = () => setTasks([]);

  // Timer Logic
  const defaultTime = 25 * 60;
  const [timeLeft, setTimeLeft] = useState(defaultTime);
  const [isRunning, setIsRunning] = useState(false);
  
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => { setIsRunning(false); setTimeLeft(defaultTime); };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Clock Logic
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const secDeg = (time.getSeconds() / 60) * 360;
  const minDeg = (time.getMinutes() / 60) * 360 + (time.getSeconds() / 60) * 6;
  const hourDeg = (time.getHours() % 12 / 12) * 360 + (time.getMinutes() / 60) * 30;

  // Calendar Logic
  const [calDate, setCalDate] = useState(new Date());
  const nextMonth = () => setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() + 1, 1));
  const prevMonth = () => setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() - 1, 1));

  const renderCalendarDays = () => {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="cal-day empty"></div>);
    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = i === today.getDate() && month === today.getMonth() && year === today.getFullYear();
      days.push(<div key={i} className={`cal-day ${isToday ? 'today' : ''}`}>{i}</div>);
    }
    return days;
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <section className="dashboard-bento hidden-scroll-up" id="dashboard">
      <div className="content-wrapper">
        <h2 className="section-title">Dashboard</h2>
        <div className="bento-grid">
          
          <div className="bento-item bento-spotify">
            <div className="bento-glass">
              <iframe 
                data-testid="embed-iframe" 
                style={{ borderRadius: '24px' }}
                src="https://open.spotify.com/embed/playlist/7llZDWkmz7JsHn5nIWiPP7?utm_source=generator" 
                width="100%" height="100%" 
                frameBorder="0" 
                allowFullScreen={false}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy">
              </iframe>
            </div>
          </div>

          <div className="bento-item bento-tasks">
            <div className="bento-glass task-card">
              <div className="task-header">
                <div className="task-title-group">
                  <CheckCircle weight="fill" />
                  <h3>Daily Task</h3>
                </div>
                <span className="task-timer">Resets in 24h</span>
              </div>
              <div className="task-input-group">
                <input 
                  type="text" 
                  placeholder="Add task..." 
                  maxLength={40} 
                  value={taskInput} 
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addTask()}
                />
                <button onClick={addTask}><Plus /></button>
              </div>
              <ul className="task-list">
                {tasks.map(t => (
                  <li key={t.id} className={t.done ? 'done' : ''} onClick={() => toggleTask(t.id)}>
                    <div className="task-checkbox">{t.done && <CheckCircle weight="fill" />}</div>
                    <span>{t.text}</span>
                  </li>
                ))}
              </ul>
              <div className="task-footer">
                <span>{tasks.filter(t => !t.done).length} tasks remaining</span>
                <button onClick={clearTasks}>Clear All</button>
              </div>
            </div>
          </div>

          <div className="bento-item bento-timer">
            <div className="bento-glass timer-box">
              <div className="timer-ui">
                <button className="timer-btn play-btn" onClick={toggleTimer}>
                  {isRunning ? <Pause weight="fill" /> : <Play weight="fill" />}
                </button>
                <div className="timer-center">
                  <div className="timer-header"><Bell weight="fill" /> <span>{isRunning ? 'Running' : 'Paused'}</span></div>
                  <div className="timer-main">{formatTime(timeLeft)}</div>
                  <div className="timer-label">Study Timer</div>
                </div>
                <button className="timer-btn reset-btn" onClick={resetTimer}><X weight="fill" /></button>
              </div>
              <div className="timer-progress-border" style={{ width: `${(timeLeft / defaultTime) * 100}%` }}></div>
            </div>
          </div>

          <div className="bento-item bento-clock">
            <div className="bento-glass clock-box">
              <div className="analog-clock">
                <div className="clock-face">
                  <div className="hand hour-hand" style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}></div>
                  <div className="hand min-hand" style={{ transform: `translateX(-50%) rotate(${minDeg}deg)` }}></div>
                  <div className="hand sec-hand" style={{ transform: `translateX(-50%) rotate(${secDeg}deg)` }}></div>
                  <div className="center-pivot"></div>
                  {[...Array(12)].map((_, i) => (
                    <div className="num" key={i} style={{ '--i': i + 1 } as React.CSSProperties}><span>{i + 1}</span></div>
                  ))}
                </div>
              </div>
              <div className="bento-label">Live Time</div>
            </div>
          </div>

          <div className="bento-item bento-cal">
            <div className="bento-glass calendar-box">
              <div className="cal-header">
                <button className="cal-nav-btn" onClick={prevMonth}><CaretLeft /></button>
                <span>{monthNames[calDate.getMonth()]} {calDate.getFullYear()}</span>
                <button className="cal-nav-btn" onClick={nextMonth}><CaretRight /></button>
              </div>
              <div className="cal-days-header">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="cal-grid">
                {renderCalendarDays()}
              </div>
              <div className="bento-label">Calendar</div>
            </div>
          </div>

          <div className="bento-item bento-quotes">
            <div className="bento-glass quote-box">
              <div className="quote-icon"><Quotes weight="fill" /></div>
              <p>{"\"I'll take a potato chip… AND EAT IT!\""}</p>
              <span>— Light Yagami (Death Note)</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
