import React, { useState, useEffect } from 'react';

function BentoClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const secDeg = (time.getSeconds() / 60) * 360;
  const minDeg = (time.getMinutes() / 60) * 360 + (time.getSeconds() / 60) * 6;
  const hourDeg = (time.getHours() / 12) * 360 + (time.getMinutes() / 60) * 30;

  return (
    <div className="bento-item bento-clock">
      <div className="bento-glass clock-box">
        <div className="analog-clock">
          <div className="clock-face">
            <div className="hand hour-hand" style={{ transform: `rotate(${hourDeg}deg)` }}></div>
            <div className="hand min-hand" style={{ transform: `rotate(${minDeg}deg)` }}></div>
            <div className="hand sec-hand" style={{ transform: `rotate(${secDeg}deg)` }}></div>
            <div className="center-pivot"></div>
            {[...Array(12)].map((_, i) => (
              <div key={i} className="num" style={{ "--i": i + 1 }}><span>{i + 1}</span></div>
            ))}
          </div>
        </div>
        <div className="bento-label">Live Time</div>
      </div>
    </div>
  );
}

export default BentoClock;
