import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-espresso text-[#ECE1D8] border-t border-[#352F2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary text-dark-espresso font-serif text-lg font-bold flex items-center justify-center">
                J
              </div>
              <div className="font-serif text-2xl font-bold tracking-widest text-[#ECE1D8]">
                JASSICA
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              A contemporary American neighbourhood cafe in Santa Monica celebrating seasonal pour-over coffees, slow-simmered spiced chai, artisan bakery, and elevated casual dining.
            </p>
            <div className="flex items-center gap-4 pt-2 text-secondary">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-primary uppercase tracking-wider">
              Opening Hours
            </h4>
            <div className="text-sm space-y-2 text-stone-300 font-mono">
              <div className="flex justify-between border-b border-stone-800 pb-1.5">
                <div>Monday &ndash; Thursday</div>
                <div className="text-white">7:00 AM &ndash; 9:30 PM</div>
              </div>
              <div className="flex justify-between border-b border-stone-800 pb-1.5">
                <div>Friday &ndash; Saturday</div>
                <div className="text-white">7:00 AM &ndash; 11:00 PM</div>
              </div>
              <div className="flex justify-between pb-1.5">
                <div>Sunday</div>
                <div className="text-white">7:30 AM &ndash; 9:00 PM</div>
              </div>
            </div>
            <p className="text-xs text-stone-400 pt-2 italic">
              Kitchen closes 45 minutes prior to cafe closing.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-primary uppercase tracking-wider">
              Explore
            </h4>
            <ul className="text-sm space-y-2 text-stone-300">
              <li>
                <Link to="/menu" className="hover:text-primary transition-colors">Our Complete Menu</Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-primary transition-colors">Book a Table Online</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">Our Roasting & Story</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-primary transition-colors">Atmosphere & Photography</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">Location & Parking</Link>
              </li>
              <li>
                <Link to="/admin" className="text-stone-500 hover:text-stone-300 text-xs">Admin Management Portal</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-primary uppercase tracking-wider">
              Visit Us
            </h4>
            <div className="text-sm text-stone-300 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>1428 Ocean Avenue, Santa Monica, CA 90401</div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:3105550192" className="hover:text-white">(310) 555-0192</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:hello@jassicacafe.com" className="hover:text-white">hello@jassicacafe.com</a>
              </div>
            </div>
            <div className="pt-2">
              <Link
                to="/reservations"
                className="inline-block bg-primary text-on-primary font-bold text-xs uppercase tracking-wider px-4 py-2 hover:bg-[#EAA95E] transition-colors rounded-none"
              >
                Reserve Your Seat
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#2C241D] flex flex-col sm:flex-row justify-between items-center text-xs text-stone-400 gap-4">
          <p>&copy; {new Date().getFullYear()} JASSICA Cafe LLC. All rights reserved.</p>
          <p className="tracking-wide">Santa Monica, California &bull; Neighborhood Artisan Kitchen</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
