import React, { useState, useEffect } from 'react';

const AnimatedCounter = ({ value, suffix = '', decimals = 0, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toFixed(decimals)}{suffix}</span>;
};

export default AnimatedCounter;
