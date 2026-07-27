import React, { useEffect, useRef } from 'react';

const AiPet: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const speechRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const sprite = spriteRef.current;
    const speech = speechRef.current;

    if (!container || !sprite || !speech) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let currentClass = 'idle';

    const setSpriteClass = (newClass: string) => {
      if (currentClass !== newClass) {
        sprite.classList.remove(currentClass);
        sprite.classList.add(newClass);
        currentClass = newClass;
      }
    };
    setSpriteClass('idle');

    let faceX = 1;
    let lastMoveTime = Date.now();
    let isSleeping = false;
    let isEating = false;
    let idleTimer = 0;
    let isBehaviorMode = false;
    let isDragging = false;
    let isAnchored = false;
    let isTrackingMouse = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let containerStartX = 0;
    let containerStartY = 0;
    let dragMoveDistance = 0;
    const speed = 1.2;
    let speechTimeout: ReturnType<typeof setTimeout>;

    const showMessage = (msg: string, duration = 3000) => {
      speech.innerText = msg;
      speech.classList.add('show');
      clearTimeout(speechTimeout);
      speechTimeout = setTimeout(() => {
        speech.classList.remove('show');
      }, duration);
    };

    const handleMove = (clientX: number, clientY: number) => {
      if (!isDragging && !isAnchored) {
        mouseX = clientX;
        mouseY = clientY;
      }
      lastMoveTime = Date.now();
      if (isSleeping) isSleeping = false;

      if (isDragging) {
        const dx = clientX - dragStartX;
        const dy = clientY - dragStartY;
        dragMoveDistance = Math.sqrt(dx * dx + dy * dy);
        currentX = containerStartX + dx;
        currentY = containerStartY + dy;
        if (dx > 0) faceX = -1;
        else if (dx < 0) faceX = 1;
      }
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchmove', onTouchMove, { passive: true });

    const eatInterval = setInterval(() => {
      if (!sprite.classList.contains('walking') && !isSleeping && Math.random() > 0.6) {
        isEating = true;
        showMessage("Nom ... 🍜", 5000);
        setTimeout(() => { isEating = false; }, 5000);
      }
    }, 120000);

    const messages = ["Exploring!", "Nice work!", "Cool site!", "I see you!", "Aayush is the best!", "Steady walking..."];
    const idleCheckInterval = setInterval(() => {
      const idleTime = Date.now() - lastMoveTime;
      if (idleTime > 20000 && !isSleeping) {
        isSleeping = true;
        showMessage("Zzz... 😴", 10000);
      } else if (!sprite.classList.contains('walking') && !isSleeping && !isEating) {
        if (Math.random() > 0.7) {
          showMessage(messages[Math.floor(Math.random() * messages.length)]);
        }
      }
    }, 5000);

    const handleDown = (isPetClick: boolean, clientX: number, clientY: number, e?: Event) => {
      if (isSleeping) {
        isSleeping = false;
        showMessage("Whoa! You woke me up!");
      }
      if (isPetClick) {
        if (e && e.stopPropagation) e.stopPropagation();
        isDragging = true;
        isSleeping = false;
        dragMoveDistance = 0;
        setSpriteClass('walking');
        dragStartX = clientX;
        dragStartY = clientY;
        containerStartX = currentX;
        containerStartY = currentY;
        showMessage("Wheee! Carrying me! 🎈", 1500);
      } else {
        if (!isDragging) {
          sprite.style.transition = "margin-top 0.2s ease";
          sprite.style.marginTop = "-20px";
          setTimeout(() => sprite.style.marginTop = "0px", 200);
        }
      }
    };

    const onMouseDown = (e: MouseEvent) => handleDown(false, e.clientX, e.clientY, e);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) handleDown(false, e.touches[0].clientX, e.touches[0].clientY, e);
    };

    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('touchstart', onTouchStart, { passive: true });

    const onSpriteMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      handleDown(true, e.clientX, e.clientY, e);
    };
    const onSpriteTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) handleDown(true, e.touches[0].clientX, e.touches[0].clientY, e);
    };

    sprite.addEventListener('mousedown', onSpriteMouseDown);
    sprite.addEventListener('touchstart', onSpriteTouchStart, { passive: true });

    const handleUp = () => {
      if (isDragging) {
        isDragging = false;
        setSpriteClass('idle');
        if (dragMoveDistance < 6) {
          isAnchored = !isAnchored;
          if (isAnchored) {
            mouseX = currentX;
            mouseY = currentY;
            showMessage("Staying here! 📍", 2000);
          } else {
            isSleeping = false;
            showMessage("Walking with you! 🐾", 2000);
          }
        } else {
          isAnchored = true;
          mouseX = currentX;
          mouseY = currentY;
          showMessage("Dropped here! 📍 (Click me to walk)", 3000);
        }
      }
    };

    document.addEventListener('mouseup', handleUp);
    document.addEventListener('touchend', handleUp);

    let animationFrameId: number;

    const animatePet = () => {
      if (isDragging) {
        container.style.transform = `translate(${currentX - 19.2}px, ${currentY - 48}px)`;
        sprite.style.transform = `scaleX(${faceX})`;
        setSpriteClass('walking');
        sprite.style.backgroundPositionY = '-51.2px';
        animationFrameId = requestAnimationFrame(animatePet);
        return;
      }

      const targetX = mouseX;
      const targetY = mouseY;
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 80) isTrackingMouse = true;
      else if (distance <= 5) isTrackingMouse = false;

      if (isTrackingMouse) {
        idleTimer = 0;
        isBehaviorMode = false;
        setSpriteClass('walking');
        if (Math.abs(dx) > Math.abs(dy) * 0.5) {
          if (dx > 0) {
            sprite.style.backgroundPositionY = '-51.2px';
            faceX = -1;
          } else {
            sprite.style.backgroundPositionY = '-51.2px';
            faceX = 1;
          }
        } else if (dy < 0) {
          sprite.style.backgroundPositionY = '-102.4px';
          faceX = 1;
        } else {
          sprite.style.backgroundPositionY = '0px';
          faceX = 1;
        }
        currentX += (dx / distance) * speed;
        currentY += (dy / distance) * speed;
      } else {
        if (!isBehaviorMode) {
          if (idleTimer === 0) {
            idleTimer = Date.now();
            setSpriteClass('idle');
            sprite.style.backgroundPosition = '0px 0px';
          } else if (Date.now() - idleTimer >= 6000) {
            isBehaviorMode = true;
            setSpriteClass('behavior');
            sprite.style.backgroundPosition = `0px 0px`;
          }
        }
      }
      sprite.style.transform = `scaleX(${faceX})`;
      container.style.transform = `translate(${currentX - 19.2}px, ${currentY - 48}px)`;

      animationFrameId = requestAnimationFrame(animatePet);
    };
    animatePet();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('mouseup', handleUp);
      document.removeEventListener('touchend', handleUp);
      sprite.removeEventListener('mousedown', onSpriteMouseDown);
      sprite.removeEventListener('touchstart', onSpriteTouchStart);
      clearInterval(eatInterval);
      clearInterval(idleCheckInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div id="ai-pet-main-container" ref={containerRef}>
      <div id="ai-pet-speech" ref={speechRef}></div>
      <div id="ai-pet" ref={spriteRef}>
        <div id="ai-pet-sprite"></div>
      </div>
    </div>
  );
};

export default AiPet;
