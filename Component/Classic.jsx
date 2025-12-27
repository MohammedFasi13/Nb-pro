import * as React from "react";

// --- GuidanceBanner Component ---
// This component displays a promotional banner with a title and a call-to-action button.
// It uses a linear gradient and is designed to be fully responsive.
const GuidanceBanner = () => {
  return (
    // Main container with full width, height, and a linear gradient background.
    // The `rounded-xl` class has been removed to create a sharp-edged banner.
    <div className="w-full h-auto py-4 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 relative overflow-hidden shadow-lg">
      {/* Background image container */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}
      />
      
      {/* Semi-transparent blue overlay to add color shade */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#26272A] to-[#26272A] opacity-60"></div>
      
      {/* Content container with flexbox for alignment */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        
        {/* Title text container */}
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-white text-2xl sm:text-3xl font-bold font-sans tracking-wide">
            You Always Get the Best Guidance
          </h2>
        </div>

        {/* Button container */}
        <div className="flex-shrink-0">
          <button className="bg-white text-[#26272A] font-semibold px-8 py-3 rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200">
            Enroll 
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component to demonstrate the GuidanceBanner ---
// We've added a top margin of `mt-4` to the main container
// to create a consistent spacing from the element above it.
export default function App() {
  return (
    <div className="w-full mt-15">
      <GuidanceBanner />
    </div>
  );
}