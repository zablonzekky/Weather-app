import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClasses = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      pathname === path
        ? 'bg-blue-700 text-white'
        : 'text-blue-800 hover:bg-blue-100 hover:text-blue-900'
    }`;

  return (
    <nav
      className={`fixed w-full z-50 ${
        isScrolled ? 'shadow-lg bg-white/90 backdrop-blur-sm' : 'bg-white shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and desktop menu */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-blue-800">
                WeatherApp <span className="text-blue-600">🌤️</span>
              </h1>
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-4">
              <Link to="/" className={linkClasses('/')}>
                Dashboard
              </Link>
              <Link to="/forecast" className={linkClasses('/forecast')}>
                Forecast
              </Link>
              <Link to="/history" className={linkClasses('/history')}>
                History
              </Link>
              <Link to="/about" className={linkClasses('/about')}>
                About
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-800 hover:text-blue-900 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="pt-2 pb-3 space-y-1 px-4">
          <Link
            to="/"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              pathname === '/'
                ? 'bg-blue-700 text-white'
                : 'text-blue-800 hover:bg-blue-100 hover:text-blue-900'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/forecast"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              pathname === '/forecast'
                ? 'bg-blue-700 text-white'
                : 'text-blue-800 hover:bg-blue-100 hover:text-blue-900'
            }`}
          >
            Forecast
          </Link>
          <Link
            to="/history"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              pathname === '/history'
                ? 'bg-blue-700 text-white'
                : 'text-blue-800 hover:bg-blue-100 hover:text-blue-900'
            }`}
          >
            History
          </Link>
          <Link
            to="/about"
            className={`block px-3 py-2 rounded-md text-base font-medium ${
              pathname === '/about'
                ? 'bg-blue-700 text-white'
                : 'text-blue-800 hover:bg-blue-100 hover:text-blue-900'
            }`}
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;