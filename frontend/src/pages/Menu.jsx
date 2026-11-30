import React, { useState, useEffect } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { menuService } from '../services/api';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  'All',
  'Hot Coffee',
  'Cold Coffee',
  'Tea & Chai',
  'Refreshing Beverages',
  'Breakfast',
  'Burgers',
  'Sandwiches',
  'Pizza',
  'Pasta',
  'Fries & Snacks',
  'Desserts'
];

const MenuPage = () => {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMenuItems();
  }, [selectedCategory]);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory !== 'All') {
        params.category = selectedCategory;
      }
      const res = await menuService.getMenuItems(params);
      if (res.data && res.data.data) {
        setItems(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching menu items:', err);
      setError('Failed to load menu items.');
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12">
      {/* Page Title & Intro */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-dark-espresso">
            The Jassica Menu
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Freshly pulled espresso, slow-simmered spiced chai, all-day breakfast, artisan pizzas, and smashed burgers prepared to order.
          </p>
        </div>

        {/* Clean Search Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-warm-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-dark-espresso text-dark-espresso placeholder-stone-400"
            />
          </div>
        </div>

        {/* Category Horizontal Navigation */}
        <div className="mt-6 border-b border-warm-border overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-2 min-w-max justify-start md:justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border ${
                  selectedCategory === cat
                    ? 'bg-dark-espresso text-white border-dark-espresso'
                    : 'bg-white text-stone-700 border-warm-border hover:border-stone-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Item Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-20 text-center font-mono text-sm text-stone-500">
            Loading...
          </div>
        ) : error ? (
          <div className="py-12 max-w-md mx-auto text-center p-6 bg-red-50 border border-red-200 text-red-700 text-sm">
            <AlertCircle className="w-6 h-6 mx-auto mb-2 text-red-500" />
            {error}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-20 text-center text-stone-500 max-w-md mx-auto space-y-3">
            <p className="font-serif text-xl font-semibold text-dark-espresso">No items found</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="text-xs font-bold uppercase tracking-wider text-dark-espresso underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <article
                key={item.id || item._id}
                className="bg-white border border-warm-border flex flex-col group hover:border-dark-espresso/30 transition-all duration-200"
              >
                {/* Natural photography */}
                <div className="relative h-56 bg-stone-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-dark-espresso/70 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xs uppercase tracking-widest">
                      Currently Unavailable
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-dark-espresso">
                      {item.name}
                    </h2>
                    <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Clean bottom line: price normal and reserve action */}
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
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
