import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CircularCarousel from '../components/CircularCarousel';

const CAROUSEL_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80',
    alt: 'Brew Bar & Roastery',
    title: 'Brew Bar',
    subtitle: 'Santa Monica'
  },
  {
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
    alt: 'Single-Origin Oat Cortado',
    title: 'Oat Cortado',
    subtitle: 'Coffee Bar'
  },
  {
    src: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80',
    alt: 'Slow-Simmered Masala Chai',
    title: 'Masala Chai',
    subtitle: 'Slow Simmered'
  },
  {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    alt: 'Double Wagyu Smashed Burger',
    title: 'Wagyu Burger',
    subtitle: 'Kitchen Classic'
  },
  {
    src: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80',
    alt: 'Margherita D.O.P. Hand-Stretched Pizza',
    title: 'Margherita Pizza',
    subtitle: 'Stone-Baked'
  },
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
    alt: 'Ocean Avenue Patio Seating',
    title: 'Ocean Patio',
    subtitle: 'Outdoor Life'
  },
  {
    src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80',
    alt: 'Ethiopian Heirloom Pour-Over',
    title: 'Heirloom Pour-Over',
    subtitle: 'Manual Brew'
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    alt: 'Evening Dining Booths',
    title: 'Evening Booth',
    subtitle: 'Atmosphere'
  },
  {
    src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
    alt: 'House Espresso Tiramisu',
    title: 'House Tiramisu',
    subtitle: 'Pastry Kitchen'
  },
  {
    src: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=900&q=80',
    alt: 'Truffle & Parmesan Fries',
    title: 'Truffle Fries',
    subtitle: 'Kitchen Bar'
  }
];

const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    title: 'Warm Afternoon at the Brew Bar',
    category: 'Interior'
  },
  {
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
    title: 'Single-Origin Oat Cortado',
    category: 'Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80',
    title: 'Ethiopian Heirloom Pour-Over',
    category: 'Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    title: 'Simmered Cardamom Masala Chai',
    category: 'Chai'
  },
  {
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    title: 'Double Wagyu Smashed Burger',
    category: 'Food'
  },
  {
    url: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=1200&q=80',
    title: 'Margherita D.O.P. Hand-Stretched Pizza',
    category: 'Food'
  },
  {
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    title: 'Patio Seating on Ocean Avenue',
    category: 'Interior'
  },
  {
    url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
    title: 'Brioche Egg & Scallion Bun',
    category: 'Food'
  },
  {
    url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80',
    title: 'House Single-Origin Tiramisu',
    category: 'Desserts'
  },
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    title: 'Evening Candlelit Dining Booth',
    category: 'Interior'
  },
  {
    url: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=80',
    title: 'Sesame Cream Slow Cold Brew',
    category: 'Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=1200&q=80',
    title: 'Parmesan Herb & Truffle Fries',
    category: 'Food'
  }
];

const GalleryPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Coffee', 'Chai', 'Food', 'Interior', 'Desserts'];

  const displayedImages = filter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* 3D CIRCULAR CAROUSEL SHOWCASE */}
      <section className="bg-[#17130E] text-white pt-16 pb-12 px-4 border-b border-[#352F2A]">
        <div className="max-w-7xl mx-auto text-center mb-8 space-y-2">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Cafe Atmosphere in 360°
          </h1>
          <p className="text-stone-400 text-sm sm:text-base max-w-2xl mx-auto font-light">
            An interactive cylinder showcase of our daily coffee bar, kitchen hearth, and dining spaces. Drag or swipe to explore.
          </p>
        </div>

        <div style={{ width: '100%', height: '700px', position: 'relative' }} className="w-full max-w-7xl mx-auto">
          <CircularCarousel
            items={CAROUSEL_ITEMS}
            preset="cylinder"
            intro="rise"
            cardWidth={360}
            aspectRatio={0.9}
            gap={32}
            speed={14}
            captions
            draggable
            fadeColor="#17130E"
          />
        </div>
      </section>

      {/* PHOTO ARCHIVE GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-espresso">
            Cafe Life &amp; Table Archive
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Everyday moments from early morning espresso dial-ins to lively evening conversations on Ocean Avenue.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border ${
                filter === c
                  ? 'bg-dark-espresso text-white border-dark-espresso'
                  : 'bg-white text-stone-700 border-warm-border hover:border-stone-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedImages.map((img, idx) => (
            <div
              key={idx}
              className="group relative bg-white border border-warm-border overflow-hidden"
            >
              <div className="h-72 overflow-hidden bg-stone-200">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4 bg-white flex justify-between items-center border-t border-warm-border">
                <h3 className="font-serif text-base font-bold text-dark-espresso">
                  {img.title}
                </h3>
                <Link
                  to="/reservations"
                  className="text-xs font-bold uppercase tracking-wider text-dark-espresso hover:text-stone-600"
                >
                  Join Us &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-white border border-warm-border p-8 text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-serif text-2xl font-bold text-dark-espresso">
            Have a Table Waiting for You
          </h2>
          <p className="text-stone-600 text-sm">
            We hold tables for 15 minutes past reservation times with automatic allocation.
          </p>
          <div>
            <Link
              to="/reservations"
              className="inline-block bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-[#EAA95E] transition-colors border border-primary-container"
            >
              Book a Table Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
