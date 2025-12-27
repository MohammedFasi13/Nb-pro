import React, { useState, useEffect } from 'react';

// Main App component that renders the full-screen carousel.
const App = () => {
  // Define the carousel items. The imageUrl will now be used as a background.
  const carouselItems = [
    {
      id: 1,
      title: 'We are a very capable digital agency',
      subtitle: 'Dolor sit amet consectetur elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.',
      buttonText: 'PURCHASE NOW',
      imageUrl: 'https://images.unsplash.com/photo-1629904869392-ae2a682d4d01?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 2,
      title: 'Our projects make a difference',
      subtitle: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      buttonText: 'LEARN MORE',
      imageUrl: 'https://plus.unsplash.com/premium_photo-1661398569178-189663c8ef9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY4fHx8ZW58MHx8fHx8'
    },
    {
      id: 3,
      title: 'We create beautiful websites',
      subtitle: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      buttonText: 'CONTACT US',
      imageUrl: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=1147&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ];

  // State to track the active slide index.
  const [activeSlide, setActiveSlide] = useState(0);

  // New states to manage the staggered fade-in effect for each element.
  const [titleMounted, setTitleMounted] = useState(false);
  const [subtitleMounted, setSubtitleMounted] = useState(false);
  const [buttonMounted, setButtonMounted] = useState(false);

  // useEffect hook to handle the staggered fade-in on component mount.
  useEffect(() => {
    // Stagger the appearance of each text element.
    setTimeout(() => setTitleMounted(true), 200);
    setTimeout(() => setSubtitleMounted(true), 400);
    setTimeout(() => setButtonMounted(true), 600);
  }, []);

  // useEffect hook to handle automatic sliding.
  useEffect(() => {
    // Set up an interval to change the slide every 5 seconds.
    const interval = setInterval(() => {
      setActiveSlide(current => (current + 1) % carouselItems.length);
    }, 5000);

    // Clean up the interval when the component unmounts.
    return () => clearInterval(interval);
  }, [carouselItems.length]);

  // Function to handle manual slide navigation.
  const handleNext = () => {
    setActiveSlide(current => (current + 1) % carouselItems.length);
  };

  const handlePrev = () => {
    setActiveSlide(current => (current - 1 + carouselItems.length) % carouselItems.length);
  };

  return (
    <div className={`relative w-full h-[90vh] font-sans overflow-hidden transition-opacity  duration-1000 ease-in ${titleMounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Carousel Items Container */}
      <div className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
        
        {/* Map through the items to create each slide */}
        {carouselItems.map((item, index) => (
          <div
            key={item.id}
            className="flex-none w-full h-full relative"
          >
            {/* The image is now an <img> tag with object-cover to fully cover the area */}
            <img 
              src={item.imageUrl} 
              alt={`Slide ${index + 1}`} 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Overlay to darken the background image for better text readability */}
            <div className="absolute inset-0 bg-black opacity-50"></div>
            
            {/* Content Section with staggered text animations */}
            <div className="relative z-10 flex items-center justify-center text-center h-full max-w-7xl mx-auto p-8 lg:p-16 text-white">
              <div className="w-full lg:w-50vw">
                {/* Title with fade-in and slide-up effect */}
                <h1 className={`text-4xl lg:text-5xl font-extrabold mb-4 transition-all duration-700 ease-in-out ${titleMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {item.title}
                </h1>
                {/* Subtitle with a slight delay */}
                <p className={`text-lg mb-8 max-w-2xl mx-auto transition-all duration-700 ease-in-out ${subtitleMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {item.subtitle}
                </p>
                {/* Button with another slight delay */}
                <button className={`bg-white text-gray-800 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-all duration-700 ease-in-out ${buttonMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {item.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons (Absolute Positioned) */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-transparent text-white rounded-full shadow-lg hover:bg-gray-300 transition-colors z-20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-transparent text-white rounded-full shadow-lg hover:bg-gray-300 transition-colors z-20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

    </div>
  );
};

export default App;