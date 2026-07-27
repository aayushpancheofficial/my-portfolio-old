export function initSparklesCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  let animationId;
  let mouse = { x: null, y: null };
  let particles = [];
  let sparkles = [];
  let meteors = [];

  let nebulae = [
    { orbitRadius: 280, angle: 0, speed: 0.0006, radius: 420, color: 'rgba(167, 139, 250, 0.15)' },
    { orbitRadius: 360, angle: Math.PI * 0.7, speed: -0.0004, radius: 480, color: 'rgba(56, 189, 248, 0.15)' },
    { orbitRadius: 180, angle: Math.PI * 1.4, speed: 0.0008, radius: 360, color: 'rgba(251, 113, 133, 0.12)' }
  ];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const onMouseMove = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (Math.random() < 0.25) {
      sparkles.push(new CosmicDust(mouse.x, mouse.y, true));
    }
  };
  window.addEventListener('mousemove', onMouseMove);

  class CosmicDust {
    constructor(x, y, isMouseSpark = false) {
      this.x = x || Math.random() * canvas.width;
      this.y = y || Math.random() * canvas.height;
      this.isMouseSpark = isMouseSpark;

      const depth = Math.random();
      this.size = isMouseSpark ? Math.random() * 3.5 + 1 : depth * 1.8 + 0.4;
      this.speedX = isMouseSpark ? (Math.random() - 0.5) * 1.6 : (Math.random() - 0.5) * 0.12 * (depth * 1.5 + 0.2);
      this.speedY = isMouseSpark ? (Math.random() - 0.5) * 1.6 - 0.4 : (Math.random() - 0.5) * 0.12 - 0.04 * (depth * 1.5 + 0.2);
      this.opacity = isMouseSpark ? 1.0 : Math.random();
      this.fadeSpeed = isMouseSpark ? Math.random() * 0.015 + 0.008 : Math.random() * 0.002 + 0.001;

      const colors = [
        'rgba(192, 132, 252, ',
        'rgba(56, 189, 248, ',
        'rgba(244, 63, 94, ',
        'rgba(253, 186, 116, ',
        'rgba(255, 255, 255, '
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      this.angle = Math.random() * Math.PI * 2;
      this.angularSpeed = Math.random() * 0.02 + 0.008;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.isMouseSpark) {
        this.opacity -= this.fadeSpeed;
      } else {
        this.angle += this.angularSpeed;
        this.opacity = 0.1 + Math.abs(Math.sin(this.angle)) * 0.9;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.colorBase + this.opacity + ')';
      ctx.shadowBlur = this.isMouseSpark ? 12 : 5;
      ctx.shadowColor = this.colorBase + '0.8)';
      ctx.fill();
      ctx.restore();
    }
  }

  class Meteor {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width * 1.5;
      this.y = -50;
      this.length = Math.random() * 100 + 80;
      this.speedX = -(Math.random() * 8 + 8);
      this.speedY = Math.random() * 8 + 8;
      this.opacity = 1.0;
      this.fadeSpeed = Math.random() * 0.015 + 0.01;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity -= this.fadeSpeed;
    }

    draw() {
      if (this.opacity <= 0) return;
      ctx.save();
      ctx.beginPath();
      const gradient = ctx.createLinearGradient(
        this.x, this.y,
        this.x - this.speedX * 2, this.y - this.speedY * 2
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, ' + this.opacity + ')');
      gradient.addColorStop(0.5, 'rgba(56, 189, 248, ' + (this.opacity * 0.5) + ')');
      gradient.addColorStop(1, 'rgba(192, 132, 252, 0)');

      ctx.strokeStyle = gradient;
      ctx.lineWidth = Math.random() * 1.5 + 1;
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.speedX * 3, this.y - this.speedY * 3);
      ctx.stroke();
      ctx.restore();
    }
  }

  const starCount = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
  for (let i = 0; i < starCount; i++) {
    particles.push(new CosmicDust());
  }

  let offsetX = 0;
  let offsetY = 0;

  function animate() {
    if (!canvas.isConnected || !document.body.classList.contains('new')) {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const targetOffsetX = (mouse.x ? (mouse.x - canvas.width / 2) * 0.08 : 0);
    const targetOffsetY = (mouse.y ? (mouse.y - canvas.height / 2) * 0.08 : 0);
    offsetX += (targetOffsetX - offsetX) * 0.05;
    offsetY += (targetOffsetY - offsetY) * 0.05;

    const cx = canvas.width / 2 + offsetX;
    const cy = canvas.height / 2 + offsetY;

    nebulae.forEach(n => {
      n.angle += n.speed;
      const nx = cx + n.orbitRadius * Math.cos(n.angle);
      const ny = cy + n.orbitRadius * Math.sin(n.angle);

      const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.radius);
      grad.addColorStop(0, n.color);
      grad.addColorStop(0.5, n.color.replace('0.08', '0.02').replace('0.06', '0.01'));
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.arc(nx, ny, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    if (Math.random() < 0.015 && meteors.length < 4) {
      meteors.push(new Meteor());
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.update();
      m.draw();
      if (m.opacity <= 0 || m.x < -100 || m.y > canvas.height + 100) {
        meteors.splice(i, 1);
      }
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.update();
      s.draw();
      if (s.opacity <= 0) {
        sparkles.splice(i, 1);
      }
    }

    ctx.lineWidth = 0.8;
    for (let i = 0; i < particles.length; i++) {
      if (mouse.x !== null && mouse.y !== null) {
        const mx = particles[i].x - mouse.x;
        const my = particles[i].y - mouse.y;
        const mDist = Math.sqrt(mx * mx + my * my);
        if (mDist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.8 - mDist / 150})`;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 80) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(192, 132, 252, ${(1 - dist / 80) * 0.15})`;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  animate();
}
