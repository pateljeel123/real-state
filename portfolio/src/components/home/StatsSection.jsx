import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return { count, ref };
}

function StatItem({ value, label, suffix = '+' }) {
  const { count, ref } = useCountUp(value);
  
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base font-sans font-medium text-white uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <StatItem value={120} label="Properties Sold" />
          <StatItem value={98} label="Happy Clients" />
          <StatItem value={8} label="Years Experience" />
          <StatItem value={5} label="Cities Covered" />
        </div>
      </div>
    </section>
  );
}
