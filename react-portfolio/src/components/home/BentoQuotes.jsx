import React, { useState, useEffect } from 'react';

const quotes = [
  { text: '"I\'ll take a potato chip… AND EAT IT!"', author: "— Light Yagami (Death Note)" },
  { text: '"If the pain doesn\'t kill me, it will only make me stronger."', author: "— Sung Jin Woo (Solo Leveling)" },
  { text: '"Whatever you lose, you\'ll find it again. But what you throw away you\'ll never get back."', author: "— Kenshin Himura" },
  { text: '"The only way to truly escape the mundane is for you to constantly be evolving."', author: "— Izaya Orihara" }
];

function BentoQuotes() {
  const [index, setIndex] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * quotes.length));
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      rotateQuote();
    }, 600000);
    return () => clearInterval(intervalId);
  }, [index]);

  const rotateQuote = () => {
    setOpacity(0);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
      setOpacity(1);
    }, 500);
  };

  return (
    <div className="bento-item bento-quotes">
      <div className="bento-glass quote-box" style={{ cursor: 'pointer' }} onClick={rotateQuote}>
        <div className="quote-icon"><i className="ph-fill ph-quotes"></i></div>
        <p style={{ opacity, transition: 'opacity 0.5s ease' }}>{quotes[index].text}</p>
        <span style={{ opacity, transition: 'opacity 0.5s ease' }}>{quotes[index].author}</span>
      </div>
    </div>
  );
}

export default BentoQuotes;
