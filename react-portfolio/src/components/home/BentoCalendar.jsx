import React, { useState } from 'react';

function BentoCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const now = new Date();
  const today = now.getDate();
  const isCurrentMonth = now.getFullYear() === year && now.getMonth() === month;

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthLastDay = new Date(year, month, 0).getDate();

  const days = [];

  for (let i = firstDay; i > 0; i--) {
    days.push({ day: prevMonthLastDay - i + 1, isOtherMonth: true });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push({ day, isToday: isCurrentMonth && day === today, isOtherMonth: false });
  }

  const totalSlots = 35;
  let remainingSlots = totalSlots - days.length;
  if (remainingSlots < 0) remainingSlots = 42 - days.length;

  for (let i = 1; i <= remainingSlots; i++) {
    days.push({ day: i, isOtherMonth: true });
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="bento-item bento-cal">
      <div className="bento-glass calendar-box">
        <div className="cal-header">
          <button className="cal-nav-btn" onClick={handlePrevMonth}><i className="ph ph-caret-left"></i></button>
          <span>{`${monthNames[month]} ${year}`}</span>
          <button className="cal-nav-btn" onClick={handleNextMonth}><i className="ph ph-caret-right"></i></button>
        </div>
        <div className="cal-days-header">
          <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
        </div>
        <div className="cal-grid">
          {days.map((d, index) => (
            <span key={index} className={`${d.isOtherMonth ? 'other-month' : ''} ${d.isToday ? 'today' : ''}`}>
              {d.day}
            </span>
          ))}
        </div>
        <div className="bento-label">Calendar</div>
      </div>
    </div>
  );
}

export default BentoCalendar;
