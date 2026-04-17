import React, { useState } from "react";
import { Link } from "react-router-dom";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 bg-blue-600">
      <div className="flex justify-between items-center px-6 md:px-12 py-4">
        <div className="text-xl font-bold text-gray-50">eGuide ICCT</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <Link to="/requirements"  className="text-gray-50 font-medium hover:text-gray-300 transition">Requirements</Link>
          <a href="#" className="text-gray-50 font-medium hover:text-gray-300 transition">Announcements</a>
          <a href="#" className="text-gray-50 font-medium hover:text-gray-300 transition">Profile</a>
        </div>
        
        {/* Hamburger Button */}
        <button 
          className="md:hidden p-2 text-gray-50 hover:text-gray-300 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu with animation */}
      <div 
        className={`md:hidden bg-blue-700 overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 py-4' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-4 px-6">
          <a href="#" className="text-gray-50 font-medium hover:text-gray-300 py-2 transition">Requirements</a>
          <a href="#" className="text-gray-50 font-medium hover:text-gray-300 py-2 transition">Announcements</a>
          <a href="#" className="text-gray-50 font-medium hover:text-gray-300 py-2 transition">Profile</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;