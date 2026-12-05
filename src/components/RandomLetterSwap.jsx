import React, { useMemo, useState } from 'react';

export default function RandomLetterSwap({
  label,
  staggerDuration = 0.025,
  className = '',
}) {
  const [hovered, setHovered] = useState(false);

  const delays = useMemo(() => {
    const indices = Array.from({ length: label.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices.map((rank) => rank * staggerDuration);
  }, [label, staggerDuration]);

  return (
    <span
      className={`rls-wrap ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex',
        position: 'relative',
        overflow: 'hidden',
        lineHeight: 1.15,
        verticalAlign: 'middle',
      }}
    >
      {Array.from(label).map((ch, i) => {
        const delay = `${delays[i]}s`;
        const char = ch === ' ' ? '\u00A0' : ch;
        return (
          <span
            key={i}
            style={{
              position: 'relative',
              display: 'inline-block',
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: hovered ? 'translateY(-100%)' : 'translateY(0%)',
                transition: `transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}`,
              }}
            >
              {char}
            </span>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                display: 'inline-block',
                transform: hovered ? 'translateY(0%)' : 'translateY(100%)',
                transition: `transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}`,
                color: '#5eb2f2',
              }}
            >
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}
