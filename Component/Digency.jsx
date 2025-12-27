import React, { useState, useEffect, useRef } from 'react';

// Main App component containing the complete design
const App = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Update state when the section enters the viewport
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        root: null, // use the viewport as the root
        rootMargin: '0px',
        threshold: 0.2 // trigger when 20% of the element is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Cleanup the observer on component unmount
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    // Main container with a light background and responsive padding.
    // Added a relative position to make the absolutely positioned background work
    // Added overflow-hidden to contain the animated background
    <div className="relative font-sans text-gray-800 antialiased overflow-hidden min-h-screen pt-20 px-6 pb-6 md:px-12 md:pb-12">
      {/* Animated background element using Tailwind's JIT and custom configuration */}

      {/* The entire services section, including the header and cards, is now wrapped in a single container */}
      <div 
        ref={sectionRef} 
        className={`relative z-10 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Centered section for the header content. Added a z-index to ensure it's on top. */}
        <div className="text-center mb-6 max-w-2xl mx-auto">
          <p className="text-sm font-medium tracking-widest text-gray-500 uppercase font-[Inter]">
            What We Do
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mt-2 font-[Inter]" id="Discover">
            Discover Our Services
          </h1>
        </div>

        {/* Grid container for the six-column layout. Added a z-index. */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto ">
          {/* First feature card: Clean Design */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl group">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border border-gray-300 mb-6 transform transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 stroke-gray-800 transition-colors duration-300 group-hover:stroke-black"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15.5 2H8.5L2 8.5V15.5L8.5 22H15.5L22 15.5V8.5L15.5 2Z" />
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2">Clean Design</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet constur adipisicing elit sed do eiusmod tempor incidid.
            </p>
          </div>

          {/* Second feature card: Web Development */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl group">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border border-gray-300 mb-6 transform transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 stroke-gray-800 transition-colors duration-300 group-hover:stroke-black"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2">Web Development</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet constur adipisicing elit sed do eiusmod tempor incidid.
            </p>
          </div>

          {/* Third feature card: Market Analysis */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl group">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border border-gray-300 mb-6 transform transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 stroke-gray-800 transition-colors duration-300 group-hover:stroke-black"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2">Market Analysis</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet constur adipisicing elit sed do eiusmod tempor incidid.
            </p>
          </div>

          {/* Fourth feature card: SEO Optimization */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl group">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border border-gray-300 mb-6 transform transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 stroke-gray-800 transition-colors duration-300 group-hover:stroke-black"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2">SEO Optimization</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet constur adipisicing elit sed do eiusmod tempor incidid.
            </p>
          </div>

          {/* Fifth feature card: Social Media Strategy */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl group">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border border-gray-300 mb-6 transform transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 stroke-gray-800 transition-colors duration-300 group-hover:stroke-black"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2">Social Media Strategy</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet constur adipisicing elit sed do eiusmod tempor incidid.
            </p>
          </div>

          {/* Sixth feature card: Content Creation */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl group">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border border-gray-300 mb-6 transform transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 stroke-gray-800 transition-colors duration-300 group-hover:stroke-black"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 14.5V20a2 2 0 002 2h12a2 2 0 002-2v-5.5M8 10l4-4 4 4M12 6v13" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2">Content Creation</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet constur adipisicing elit sed do eiusmod tempor incidid.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;