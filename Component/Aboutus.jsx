import React from 'react';
import { createRoot } from 'react-dom/client';

// Main App component
export default function App() {
  return (
    // Main container with full height and Inter font
    <div className="bg-white font-sans text-gray-800">
      <DigitalMarketingSection />
    </div>
  );
}

// Digital Marketing section component
function DigitalMarketingSection() {
  return (
    // Added 'flex items-center justify-center' to vertically and horizontally center the content
    <div className="flex items-center justify-center min-h-screen">
      {/* Reduced vertical padding to remove some space from the top and bottom */}
      <div className="container mx-auto px-16 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left-side Image Gallery with relative positioning for absolute children */}
          <div className="w-full lg:w-1/2 relative">
            {/* Top image container with a wider width and increased height, now with responsive widths and a defined height. */}
            <div className="w-full md:w-[38vw] mx-auto overflow-hidden shadow-xl mb-35 mr-22 " style={{ height: '400px' }}>
              {/* Main image with alt text and responsive styling */}
              <img
                src="https://plus.unsplash.com/premium_photo-1683133974170-762dc561d292?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="A person working on an AC unit"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom image container with a smaller width, positioned absolutely for overlap */}
            <div className="absolute right-0 md:w-[30vw] -bottom-1 overflow-hidden shadow-xl z-10 " style={{ height: '300px' }}>
              {/* Secondary image with alt text and responsive styling */}
              <img
                src="https://plus.unsplash.com/premium_photo-1683133974170-762dc561d292?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="A hand holding an AC remote"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right-side Content Section */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-center lg:text-left">
            <p className="text-sm font-semibold text-[#26272A] tracking-wide uppercase mb-2">WELCOME TO DIGITAL MARKETING</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#26272A] leading-tight mb-6">
              Creative Digital Marketing Solutions
            </h1>
            <p className="text-gray-600 mb-8">
              We provide our clients with a dedicated team of marketing experts focused on driving results. With our proven strategies, you will achieve significant growth, increase your online presence, and connect with your target audience more effectively. We believe in building lasting partnerships and showing our commitment through exceptional service.
            </p>

            {/* List of key services */}
            <ul className="text-gray-600 space-y-4 mb-8">
              <li className="flex items-center space-x-3">
                <svg className="h-6 w-6 text-[#26272A]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span>Targeted Social Media Campaigns</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="h-6 w-6 text-[#26272A]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span>Search Engine Optimization (SEO)</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="h-6 w-6 text-[#26272A]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span>Compelling Content Creation</span>
              </li>
            </ul>

            {/* Call-to-action button */}
            <button className="px-8 py-3 font-semibold text-[#E5C14F] border-2 border-[#E5C14F] rounded-lg hover:bg-[#E5C14F] hover:text-white transition-colors">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Find the root element and render the app
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}