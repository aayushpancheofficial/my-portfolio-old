(function () {
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 0, 1);
  const end = new Date(year + 1, 0, 1);
  const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1;
  const percent = ((daysPassed / totalDays) * 100).toFixed(1);

  const yearProgressLabel = document.getElementById('year-progress-label');
  const yearProgressText = document.getElementById('year-progress-text');
  
  if(yearProgressLabel) yearProgressLabel.textContent = year + " PROGRESS";
  if(yearProgressText) yearProgressText.innerHTML = percent + "% &bull; DAY " + daysPassed + "/" + totalDays;
  
  setTimeout(() => {
    const fill = document.getElementById('year-progress-fill');
    if (fill) fill.style.width = percent + "%";
  }, 500);

  // GitHub Graph Logic
  let fullData = null;
  const container = document.getElementById('calendar-grid');
  const yearsContainer = document.getElementById('calendar-years');
  const totalSpan = document.getElementById('calendar-total');
  const countHeader = document.getElementById('github-contributions-count');

  if (!container || !yearsContainer || !totalSpan || !countHeader) return; // Exit if not on the page

  const levelsMap = {
    0: "#161b22",
    1: "#391954",
    2: "#5b2785",
    3: "#8642cc",
    4: "#b57aff"
  };

  function renderCalendar(yearToRender) {
    container.innerHTML = '';

    // Update active button
    document.querySelectorAll('.year-btn').forEach(btn => {
      if (parseInt(btn.dataset.year) === yearToRender) {
        btn.style.background = '#39225f';
        btn.style.border = '1px solid #5b2785';
        btn.style.color = '#fff';
      } else {
        btn.style.background = 'transparent';
        btn.style.border = '1px solid rgba(255,255,255,0.1)';
        btn.style.color = 'rgba(255,255,255,0.5)';
      }
    });

    // Filter days for the year
    const days = fullData.contributions.filter(d => d.date.startsWith(yearToRender.toString()));
    const total = fullData.total[yearToRender] || 0;

    totalSpan.textContent = `${total} contributions in ${yearToRender}`;
    if (yearToRender === year) {
      countHeader.textContent = total;
    }

    // Determine start day of the week for Jan 1st
    if (days.length > 0) {
      const firstDate = new Date(days[0].date);
      let emptyDays = firstDate.getDay();
      for (let i = 0; i < emptyDays; i++) {
        const block = document.createElement('div');
        block.style.width = '12px';
        block.style.height = '12px';
        block.style.borderRadius = '2px';
        block.style.backgroundColor = 'transparent';
        container.appendChild(block);
      }

      days.forEach(day => {
        const block = document.createElement('div');
        block.style.width = '12px';
        block.style.height = '12px';
        block.style.borderRadius = '2px';
        block.style.backgroundColor = levelsMap[day.level] || "#161b22";
        block.title = `${day.count} contributions on ${day.date}`;
        container.appendChild(block);
      });
    }
  }

  // Fetch total GitHub contributions
  fetch('https://github-contributions-api.jogruber.de/v4/aayushpancheofficial?y=all')
    .then(res => res.json())
    .then(data => {
      if (data && data.contributions) {
        fullData = data;
        // Generate year buttons
        const years = Object.keys(data.total).filter(y => y !== 'lastYear' && y !== '2025').map(Number).sort((a, b) => b - a);
        yearsContainer.innerHTML = '';
        years.forEach(y => {
          const btn = document.createElement('button');
          btn.className = 'year-btn';
          btn.dataset.year = y;
          btn.textContent = y;
          btn.style.padding = '5px 15px';
          btn.style.borderRadius = '20px';
          btn.style.cursor = 'pointer';
          btn.style.fontSize = '14px';
          btn.style.fontWeight = '600';
          btn.style.fontFamily = 'inherit';
          btn.style.transition = 'all 0.3s';

          btn.addEventListener('click', () => {
            renderCalendar(y);
          });
          yearsContainer.appendChild(btn);
        });

        const latestYear = years.includes(year) ? year : years[0];
        renderCalendar(latestYear);
      }
    })
    .catch(err => console.error('Failed to fetch contributions:', err));
})();
