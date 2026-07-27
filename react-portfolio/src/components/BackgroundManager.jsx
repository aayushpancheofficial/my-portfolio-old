import React, { useEffect } from 'react';

// Simplified background manager that uses existing CSS logic
function BackgroundManager() {
  useEffect(() => {
    // Rain Initialization
    function initRain() {
      const canvas = document.getElementById('rain-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let drops = [];
    
      function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    
      function initDrops() {
        drops = [];
        const dropCount = canvas.width / 6;
        for (let i = 0; i < dropCount; i++) {
          drops.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            length: Math.random() * 20 + 10,
            speed: Math.random() * 10 + 5
          });
        }
      }
    
      function drawRain() {
        if (!document.body.classList.contains('rain')) {
          requestAnimationFrame(drawRain);
          return;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i < drops.length; i++) {
          const drop = drops[i];
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x, drop.y + drop.length);
          drop.y += drop.speed;
          if (drop.y > canvas.height) {
            drop.y = -drop.length;
            drop.x = Math.random() * canvas.width;
          }
        }
        ctx.stroke();
        requestAnimationFrame(drawRain);
      }
    
      window.addEventListener('resize', () => {
        resizeCanvas();
        initDrops();
      });
    
      resizeCanvas();
      initDrops();
      drawRain();
    }

    // Snow Initialization
    function initSnow() {
      const canvas = document.getElementById('snow-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let flakes = [];
    
      function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    
      function initFlakes() {
        flakes = [];
        const flakeCount = canvas.width / 8;
        for (let i = 0; i < flakeCount; i++) {
          flakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            speedY: Math.random() * 1.5 + 0.5,
            speedX: Math.random() * 1 - 0.5
          });
        }
      }
    
      function drawSnow() {
        if (!document.body.classList.contains('snow')) {
          requestAnimationFrame(drawSnow);
          return;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        for (let i = 0; i < flakes.length; i++) {
          const flake = flakes[i];
          ctx.moveTo(flake.x, flake.y);
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          flake.y += flake.speedY;
          flake.x += flake.speedX;
          if (flake.y > canvas.height) {
            flake.y = -flake.radius;
            flake.x = Math.random() * canvas.width;
          }
        }
        ctx.fill();
        requestAnimationFrame(drawSnow);
      }
    
      window.addEventListener('resize', () => {
        resizeCanvas();
        initFlakes();
      });
    
      resizeCanvas();
      initFlakes();
      drawSnow();
    }

    initRain();
    initSnow();
  }, []);

  return null;
}

export default BackgroundManager;
