import { useEffect, useState } from 'react';

/**
 * Custom hook that adds IntersectionObserver-based fade-in
 * to elements with the `.fade-in` class within a given container ref.
 */
export function useFadeIn(ref) {
  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = ref.current.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ref]);
}

/**
 * Custom hook for the wedding countdown timer.
 * Returns { days, hours, minutes, isPast }.
 */
export function useCountdown(targetDate) {
  const [time, setTime] = useState(() => calculateTime(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return time;
}

function calculateTime(targetDate) {
  const now = new Date().getTime();
  const distance = new Date(targetDate).getTime() - now;

  if (distance < 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    isPast: false,
  };
}
