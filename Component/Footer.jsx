import React, { useState } from 'react';
import { Twitter, Facebook, Instagram, Linkedin, Sun, Moon } from 'lucide-react';

const Footer = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // You would typically add logic here to toggle a 'dark' class on the body or html element
    // For this single-file component, we'll use state to change the icon
  };

  return (
    <footer className="bg-[#0A0906] text-neutral-300 py-25 px-12 md:px-24 font-sans flex items-center justify-center">
      <div className="container mx-auto max-w-7xl">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-neutral-700 pb-16">
          {/* Stay Connected Section */}
          <div className="flex flex-col space-y-4 ">
            <h3 className="text-xl font-bold text-white">Stay Connected</h3>
            <p className="text-sm text-neutral-400">Join our newsletter for the latest updates and exclusive offers.</p>
            <div className="flex rounded-md overflow-hidden border border-neutral-700 focus-within:border-neutral-500">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow p-2 bg-neutral-900 text-neutral-300 placeholder-neutral-500 outline-none"
              />
              <button className="bg-neutral-800 text-white p-2 flex items-center justify-center hover:bg-neutral-700 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send"><path d="m22 2-7 19-3-6L2 12l19-7Z"/><path d="M11.5 11.5 22 2"/></svg>
              </button>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xl font-bold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Us Section */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xl font-bold text-white">Contact Us</h3>
            <address className="not-italic text-sm space-y-2">
              <p>123 Innovation Street</p>
              <p>Tech City, TC 12345</p>
              <p>Phone: (123) 456-7890</p>
              <p>Email: <a href="mailto:hello@example.com" className="hover:text-white transition-colors">hello@example.com</a></p>
            </address>
          </div>

          {/* Follow Us Section */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xl font-bold text-white">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-neutral-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter" className="text-neutral-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" aria-label="Instagram" className="text-neutral-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" aria-label="LinkedIn" className="text-neutral-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>

          </div>
        </div>

        {/* Copyright and Legal Links */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-6 text-sm text-neutral-400">
          <p>© 2024 Your Company. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;