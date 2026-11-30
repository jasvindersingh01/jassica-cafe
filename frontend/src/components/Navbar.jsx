import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Clock, MapPin, Phone } from 'lucide-react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-warm-border">
      {/* Top micro bar */}
      <div className="bg-dark-espresso text-[#ECE1D8] text-xs py-2 px-4 border-b border-[#2C241D]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-secondary">
              <MapPin className="w-3.5 h-3.5" /> 1428 Ocean Ave, Santa Monica, CA
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-stone-300">
              <Clock className="w-3.5 h-3.5" /> Open Daily: 7:00 AM &ndash; 10:00 PM
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:3105550192" className="flex items-center gap-1 text-secondary hover:text-primary transition-colors">
              <Phone className="w-3 h-3" /> (310) 555-0192
            </a>
            <Link to="/admin" className="text-stone-400 hover:text-stone-200 transition-colors pl-2 border-l border-stone-700">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Wordmark */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-dark-espresso text-primary border border-primary/40 flex items-center justify-center font-serif text-xl font-bold tracking-wider rounded-none shadow-sm group-hover:border-primary transition-colors">
              J
            </div>
            <div>
              <div className="font-serif text-2xl font-bold tracking-widest text-dark-espresso block leading-tight">
                JASSICA
              </div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-brown font-semibold block">
                Santa Monica Cafe &bull; Est. 2018
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3.5 py-2 text-sm font-semibold tracking-wide uppercase transition-colors rounded-none ${
                  isActive(link.path)
                    ? 'text-dark-espresso border-b-2 border-primary font-bold'
                    : 'text-stone-600 hover:text-dark-espresso hover:bg-stone-100/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Book a Table Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/reservations"
              className="bg-primary text-on-primary hover:bg-[#EAA95E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 border border-primary-container shadow-sm inline-flex items-center gap-2 rounded-none"
            >
              Book a Table
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-dark-espresso hover:bg-stone-200/50 rounded-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-warm-border px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 text-sm font-semibold uppercase tracking-wider ${
                isActive(link.path)
                  ? 'bg-primary/10 text-dark-espresso font-bold border-l-4 border-primary'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              to="/reservations"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-primary text-on-primary py-3 text-xs font-bold uppercase tracking-widest border border-primary-container shadow-sm"
            >
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
