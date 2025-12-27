import React, { useState, useEffect, useRef } from 'react';

// Main App component to render the Navbar and some content to enable scrolling
export default function App() {
  return (
      <Navbar />
  );
}

// Navbar component with responsive design and dropdown functionality
function Navbar() {
  // State to track which dropdown is open on desktop (hover)
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(null);
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State to track which dropdown is open on mobile (click)
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(null);
  
  // State and ref for the parallax fade-in effect
  const navRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // State for the scroll-based styling
  const [isScrolled, setIsScrolled] = useState(false);

  // Set up the IntersectionObserver to trigger the fade-in effect on load
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        root: null, // use the viewport as the root
        rootMargin: '0px',
        threshold: 0.1 // trigger when 10% of the element is visible
      }
    );

    if (navRef.current) {
      observer.observe(navRef.current);
    }

    // Add scroll event listener to track scroll position
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the observer and scroll listener on component unmount
    return () => {
      if (navRef.current) {
        observer.unobserve(navRef.current);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Empty dependency array ensures this effect runs only once

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#' },
    {
      name: 'Services',
      href: '#',
      dropdown: [
        { name: 'Web Design', href: '#' },
        { name: 'SEO Optimization', href: '#' },
        { name: 'Content Writing', href: '#' },
      ],
    },
    {
      name: 'Pages',
      href: '#',
      dropdown: [
        { name: 'Pricing', href: '#' },
        { name: 'Team', href: '#' },
        { name: 'Testimonials', href: '#' },
      ],
    },
    {
      name: 'News',
      href: '#',
      dropdown: [
        { name: 'Latest News', href: '#' },
        { name: 'Blog', href: '#' },
      ],
    },
    { name: 'Contact Us', href: '#' },
  ];

  // Function to toggle desktop dropdown on mouse enter/leave
  const handleDesktopDropdownEnter = (index) => {
    setIsDesktopDropdownOpen(index);
  };

  const handleDesktopDropdownLeave = () => {
    setIsDesktopDropdownOpen(null);
  };

  // Function to toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Close any open mobile dropdowns when the main menu is toggled
    setIsMobileDropdownOpen(null);
  };

  // Function to toggle mobile dropdown on click
  const toggleMobileDropdown = (index) => {
    setIsMobileDropdownOpen(isMobileDropdownOpen === index ? null : index);
  };

  return (
    <nav 
      ref={navRef}
      className={`
        bg-white shadow-md p-4 md:py-6 md:px-8 sticky top-0 z-50 transition-all duration-700 ease-out font-[Inter]
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}
        ${isScrolled ? 'md:py-4 md:shadow-lg' : 'md:rounded-b-lg'}
      `}
    >
      <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left-aligned logo section */}
        <div className="flex-shrink-0">
          <a href="#" className="text-2xl md:text-3xl font-bold tracking-tight font-[Inter] text-[#26272A]">
            Digency<span className="text-blue-600">.</span>
          </a>
        </div>

        {/* Navigation Links - Hidden on mobile, flex on desktop */}
        <div className="hidden md:flex flex-grow justify-center">
          <ul className="flex items-center space-x-10">
            {navLinks.map((link, index) => (
              <li
                key={index}
                className="relative"
                onMouseEnter={() => link.dropdown && handleDesktopDropdownEnter(index)}
                onMouseLeave={() => link.dropdown && handleDesktopDropdownLeave()}
              >
                <a
                  href={link.href}
                  className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium flex items-center"
                >
                  {link.name}
                  {link.dropdown && (
                    <svg
                      className={`ml-1 h-4 w-4 transform transition-transform duration-200 ${isDesktopDropdownOpen === index ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>
                {/* Dropdown Menu for desktop */}
                {link.dropdown && isDesktopDropdownOpen === index && (
                  <ul className="absolute left-0 top-full mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden z-10 transition-all duration-300">
                    {link.dropdown.map((subLink, subIndex) => (
                      <li key={subIndex}>
                        <a
                          href={subLink.href}
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        >
                          {subLink.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right-aligned items for both mobile and desktop */}
        <div className="flex-shrink-0 flex items-center space-x-2">
          {/* Mobile Menu Button - now on the right side of the header */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700 p-2 rounded-lg transition-colors duration-200">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
          {/* Enroll button - only visible on desktop */}
          <div className="hidden md:flex items-center">
            <button className="bg-[#26272A] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#343536] transition-colors duration-200">
              Enroll
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Shown when isMenuOpen is true */}
      <div className={`md:hidden mt-4 transition-all duration-300 ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <ul className="flex flex-col space-y-2">
          {navLinks.map((link, index) => (
            <li key={index} className="relative">
              {/* Added a click handler to toggle mobile dropdowns */}
              <button
                onClick={() => link.dropdown && toggleMobileDropdown(index)}
                className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200 focus:outline-none"
              >
                <span>{link.name}</span>
                {link.dropdown && (
                  <svg
                    className={`ml-2 h-4 w-4 transform transition-transform duration-200 ${isMobileDropdownOpen === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
              
              {/* Dropdown Menu for mobile, now toggled by click */}
              {link.dropdown && (
                <ul className={`pl-6 mt-1 space-y-1 transition-all duration-300 ${isMobileDropdownOpen === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  {link.dropdown.map((subLink, subIndex) => (
                    <li key={subIndex}>
                      <a
                        href={subLink.href}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors duration-200"
                      >
                        {subLink.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        {/* Enroll button - now inside the mobile menu */}
        <div className="mt-4 px-4">
          <button className="w-full bg-[#26272A] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#343536] transition-colors duration-200">
            Enroll
          </button>
        </div>
      </div>
    </nav>
  );
}