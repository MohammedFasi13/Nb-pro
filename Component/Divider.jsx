import React, { useState, useEffect, useRef } from 'react';
import { Layers, Users, Coffee, Trophy } from "lucide-react";

// Main App component to render the StatsSection
export default function App() {
  return (
    // Added a main wrapper with a defined height and overflow-y-auto to enable scrolling.
    <div className="bg-gray-100 font-sans h-full overflow-y-auto">
      <StatsSection />
    </div>
  );
}

// StatsSection component with count-up animation
function StatsSection() {
  const stats = [
    { icon: <Layers className="w-10 h-10 text-gray-400" />, value: 230, label: "Projects Done" },
    { icon: <Users className="w-10 h-10 text-gray-400" />, value: 789, label: "Satisfied Clients" },
    { icon: <Coffee className="w-10 h-10 text-gray-400" />, value: 580, label: "Cup of Coffee" },
    { icon: <Trophy className="w-10 h-10 text-gray-400" />, value: 129, label: "Awards Won" },
  ];

  // Component to handle the count-up animation for a single stat
  const AnimatedStat = ({ value, label, icon }) => {
    const [count, setCount] = useState(0);
    const statRef = useRef(null);
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
      // Create an IntersectionObserver to detect when the element is in view
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isIntersecting) {
            setIsIntersecting(true);
          }
        },
        { threshold: 0.5 } // Trigger when 50% of the element is visible
      );

      if (statRef.current) {
        observer.observe(statRef.current);
      }

      // Cleanup the observer
      return () => {
        if (statRef.current) {
          observer.unobserve(statRef.current);
        }
      };
    }, [isIntersecting]);

    useEffect(() => {
      // Start counting up when the component is intersecting
      if (isIntersecting) {
        let start = 0;
        const duration = 2000; // 2 seconds
        const startTime = performance.now();

        const animateCount = (timestamp) => {
          const progress = timestamp - startTime;
          const percentage = Math.min(progress / duration, 1);
          setCount(Math.floor(percentage * value));

          if (progress < duration) {
            requestAnimationFrame(animateCount);
          } else {
            setCount(value); // Ensure the final value is exact
          }
        };

        requestAnimationFrame(animateCount);
      }
    }, [isIntersecting, value]);

    return (
      <div ref={statRef} className="flex items-center justify-center space-x-4 py-8 px-4 font-[Inter]">
        {icon}
        <div className="text-left">
          <p className="text-4xl text-white font-semibold">{count}</p>
          <p className="text-gray-400">{label}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#26272A] py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-700">
        {stats.map((stat, index) => (
          <AnimatedStat
            key={index}
            value={stat.value}
            label={stat.label}
            icon={stat.icon}
          />
        ))}
      </div>
    </div>
  );
}