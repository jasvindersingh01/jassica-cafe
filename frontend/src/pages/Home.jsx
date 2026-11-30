import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Utensils, Star, ArrowRight, ShieldCheck, Award, Heart } from 'lucide-react';
import { menuService } from '../services/api';
import CircularCarousel from '../components/CircularCarousel';

const ATMOSPHERE_ITEMS = [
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
  }
];

const Home = () => {
  const [popularItems, setPopularItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    menuService.getMenuItems({ availableOnly: 'true' })
      .then(res => {
        if (res.data && res.data.data) {
          const popular = res.data.data.filter(item => item.isPopular).slice(0, 6);
          setPopularItems(popular.length > 0 ? popular : res.data.data.slice(0, 6));
        }
      })
      .catch(err => console.error('Error fetching popular items:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#17130E] text-[#ECE1D8] overflow-hidden border-b border-[#352F2A]">
        {/* Subtle background image overlay */}
        <div className="absolute inset-0 z-0 opacity-30 mix-blend-luminosity">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80"
            alt="Jassica Cafe Atmosphere"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-36">
          <div className="max-w-3xl space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
              Craft Coffee, Spiced Chai &amp; Fresh Kitchen Classics.
            </h1>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl font-light">
              Welcome to Jassica. We pull single-origin espresso, simmer slow-steeped Kashmiri and masala chais, and prepare brioche breakfast buns, artisan pizzas, and smashed burgers to order every day.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/reservations"
                className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-4 text-center hover:bg-[#EAA95E] transition-colors border border-primary-container shadow-md"
              >
                Reserve a Table
              </Link>
              <Link
                to="/menu"
                className="bg-transparent text-white font-semibold text-xs uppercase tracking-widest px-8 py-4 text-center border border-stone-500 hover:border-white hover:bg-white/5 transition-colors"
              >
                Explore Full Menu
              </Link>
            </div>

            {/* Quick credentials banner */}
            <div className="pt-8 border-t border-stone-800 grid grid-cols-3 gap-6 text-xs text-stone-400">
              <div>
                <div className="font-mono text-lg font-bold text-white">100%</div>
                <div>Ethically Sourced Beans</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white">Daily</div>
                <div>In-House Bakery</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white">60 Min</div>
                <div>Guaranteed Table Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SPECIALTIES STRIP */}
      <section className="bg-[#FAF7F2] py-16 border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-espresso">
              Crafted with Care, Poured with Passion
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-warm-border shadow-sm">
              <div className="w-12 h-12 bg-[#FAF7F2] border border-warm-border flex items-center justify-center text-primary-container mb-6">
                <Coffee className="w-6 h-6 text-dark-espresso" />
              </div>
              <h3 className="font-serif text-xl font-bold text-dark-espresso mb-3">
                Single-Origin Espresso &amp; Pour-Over
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                We partner with direct-trade micro-lot roasters across Ethiopia, Colombia, and Guatemala to bring out distinct jasmine, stone fruit, and dark cocoa profiles in every cup.
              </p>
            </div>

            <div className="bg-white p-8 border border-warm-border shadow-sm">
              <div className="w-12 h-12 bg-[#FAF7F2] border border-warm-border flex items-center justify-center text-primary-container mb-6">
                <Utensils className="w-6 h-6 text-dark-espresso" />
              </div>
              <h3 className="font-serif text-xl font-bold text-dark-espresso mb-3">
                Slow-Simmered Spiced Chai
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Whole green cardamom pods, crushed fresh ginger root, and cracked peppercorns slow-steeped in rich Assam black tea, balanced with warm whole or oat milk.
              </p>
            </div>

            <div className="bg-white p-8 border border-warm-border shadow-sm">
              <div className="w-12 h-12 bg-[#FAF7F2] border border-warm-border flex items-center justify-center text-primary-container mb-6">
                <Award className="w-6 h-6 text-dark-espresso" />
              </div>
              <h3 className="font-serif text-xl font-bold text-dark-espresso mb-3">
                All-Day Kitchen &amp; Fresh Fare
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                From morning egg brioche sandwiches and avocado sourdough tartines to evening artisan pizzas and smashed wagyu burgers, every dish is prepared to order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR MENU HIGHLIGHTS */}
      <section className="bg-white py-20 border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-espresso">
                Popular Menu Selections
              </h2>
            </div>
            <Link
              to="/menu"
              className="mt-4 md:mt-0 text-sm font-bold uppercase tracking-wider text-dark-espresso hover:text-stone-600 inline-flex items-center gap-1.5 border-b-2 border-dark-espresso pb-1"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center text-stone-400 font-mono text-sm">
              Loading current kitchen menu...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularItems.map((item) => (
                <div key={item.id || item._id} className="group border border-warm-border bg-[#FAF7F2] overflow-hidden flex flex-col">
                  <div className="relative h-60 overflow-hidden bg-stone-200">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-dark-espresso mb-2">
                        {item.name}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-warm-border flex items-center justify-between">
                      <div className="font-mono text-base font-semibold text-dark-espresso">
                        ${Number(item.price).toFixed(2)}
                      </div>
                      <Link
                        to="/reservations"
                        className="text-xs font-bold text-dark-espresso hover:text-stone-600 uppercase tracking-wider"
                      >
                        Book Table &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. STORY / CAFE ATMOSPHERE PHOTO SECTION */}
      <section className="bg-[#FAF7F2] py-20 border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Story Content */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-espresso leading-snug">
                An Unhurried Corner by Ocean Avenue
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed text-sm sm:text-base">
                <p>
                  Jassica was born out of a simple desire: to create a welcoming neighborhood space where the smell of freshly roasted beans, simmering cardamom chai, and warm baked focaccia greets you the moment you open the door.
                </p>
                <p>
                  Whether you are dropping in for a quick morning flat white, settling into our velvet lounge chairs for an afternoon conversation, or joining us for an intimate dinner with friends, we treat every table with the warmth of an old friend’s living room.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-6 text-sm text-dark-espresso font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-dark-espresso" />
                  <div>Reserved Seating Guarantee</div>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-dark-espresso" />
                  <div>Locally Owned &amp; Operated</div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-block bg-dark-espresso text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 hover:bg-stone-800 transition-colors"
                >
                  Read Our Full Story
                </Link>
              </div>
            </div>

            {/* Right Images Mosaic */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                  alt="Cafe Interior"
                  className="w-full h-64 object-cover border border-warm-border"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
                  alt="Espresso Machine Pouring"
                  className="w-full h-48 object-cover border border-warm-border"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                  alt="Dining Table Setting"
                  className="w-full h-48 object-cover border border-warm-border"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80"
                  alt="Artisan Sandwich and Coffee"
                  className="w-full h-64 object-cover border border-warm-border"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5. 3D ATMOSPHERE CAROUSEL */}
      <section className="bg-[#17130E] text-white py-20 px-4 border-b border-[#352F2A] overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-10 space-y-2">
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
            Life Inside Jassica
          </h2>
          <p className="text-stone-400 text-base max-w-xl mx-auto font-light">
            An interactive cylinder showcase of our roastery, espresso bar, and dining tables. Swipe or drag to rotate.
          </p>
        </div>

        <div style={{ width: '100%', height: '700px', position: 'relative' }} className="w-full max-w-7xl mx-auto">
          <CircularCarousel
            items={ATMOSPHERE_ITEMS}
            preset="cylinder"
            intro="rise"
            cardWidth={360}
            aspectRatio={0.9}
            gap={32}
            speed={12}
            captions
            draggable
            fadeColor="#17130E"
          />
        </div>
      </section>

      {/* 5. GUEST TESTIMONIALS */}
      <section className="bg-white py-20 border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="font-serif text-3xl font-bold text-dark-espresso">
              Loved by Our Santa Monica Neighbors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#FAF7F2] border border-warm-border flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed">
                  &ldquo;The Cardamom Masala Chai here is hands down the best on the Westside. Real spices, steeped to perfection. Plus reserving a table online is effortless.&rdquo;
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-warm-border text-xs">
                <div className="font-bold text-dark-espresso">Sarah Jenkins</div>
                <div className="text-stone-500">Santa Monica Local</div>
              </div>
            </div>

            <div className="p-8 bg-[#FAF7F2] border border-warm-border flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed">
                  &ldquo;Jassica nails both high-end espresso and serious food. The smash wagyu burger and truffle fries during evening hours are an absolute must.&rdquo;
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-warm-border text-xs">
                <div className="font-bold text-dark-espresso">David Chen</div>
                <div className="text-stone-500">Coffee Enthusiast</div>
              </div>
            </div>

            <div className="p-8 bg-[#FAF7F2] border border-warm-border flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed">
                  &ldquo;Warm lighting, unhurried pace, and outstanding Basque cheesecake. It feels like the neighborhood cafes in Paris or New York, right here by the ocean.&rdquo;
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-warm-border text-xs">
                <div className="font-bold text-dark-espresso">Elena Rossi</div>
                <div className="text-stone-500">Food Writer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION - BOOK A TABLE BANNER */}
      <section className="bg-dark-espresso text-white py-16 px-4 border-b border-[#352F2A]">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Reserve Your Table at Jassica
          </h2>
          <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Planning brunch with colleagues, a coffee meeting, or an evening dinner? We reserve your table for 60 minutes with instant online confirmation and automatic email notifications.
          </p>
          <div className="pt-4">
            <Link
              to="/reservations"
              className="inline-block bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-4 hover:bg-[#EAA95E] transition-colors shadow-lg"
            >
              Book a Table Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
