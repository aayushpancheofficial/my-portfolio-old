import React, { useState, useEffect } from 'react';

const roles = ["Engineer", "Web Developer", "Animator", "Student"];

function TypeWriter() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeoutId;
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      if (text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        timeoutId = setTimeout(() => {}, 400); // pause before typing next
      } else {
        timeoutId = setTimeout(() => {
          setText(currentRole.substring(0, text.length - 1));
        }, 40); // deleting speed
      }
    } else {
      if (text === currentRole) {
        timeoutId = setTimeout(() => {
          setIsDeleting(true);
        }, 1500); // pause at end
      } else {
        timeoutId = setTimeout(() => {
          setText(currentRole.substring(0, text.length + 1));
        }, 80); // typing speed
      }
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, roleIndex]);

  return (
    <h2 className="hero-subtitle">
      <span className="typewriter-text">{text}</span>
      <span className="cursor">|</span>
    </h2>
  );
}

export default TypeWriter;
