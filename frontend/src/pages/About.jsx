import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* Editorial Header */}
      <section className="bg-dark-espresso text-[#ECE1D8] py-20 border-b border-[#352F2A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Rooted in Santa Monica
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-light">
            An independent American neighborhood cafe celebrating seasonal pour-overs, heirloom masala chai, and honest California cooking.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-stone-700 leading-relaxed text-base">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-espresso">
              Coffee Roasted with Intention, Chai Simmered with Patience
            </h2>
            <p>
              Jassica began as a small passion project among baristas and cooks who felt neighborhood cafes were drifting into cold, hurried spaces. We wanted a return to the warmth of classic coffee culture—where the espresso is pulled deliberately, the chai takes 25 minutes of slow simmering to extract its essential botanicals, and guests are invited to pause.
            </p>
            <p>
              Located a short stroll from the Pacific shoreline along Ocean Avenue, we serve early-morning risers, creative freelancers, neighborhood families, and evening diners looking for artisan smash burgers and wood-fired pizzas.
            </p>
            <p>
              Every cup of coffee is ground to order, our sauces and aiolis are whipped fresh every morning, and our brioche and focaccia are delivered daily by local independent bakeries.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80"
              alt="Pouring pour-over coffee"
              className="w-full h-80 object-cover border border-warm-border"
            />
            <img
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80"
              alt="Barista at the brew bar"
              className="w-full h-80 object-cover border border-warm-border mt-8"
            />
          </div>
        </div>
      </section>

      {/* Quality Pillars */}
      <section className="bg-white py-20 border-y border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="font-serif text-3xl font-bold text-dark-espresso">
              The Principles That Guide Jassica
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#FAF7F2] border border-warm-border">
              <div className="w-10 h-10 bg-dark-espresso text-primary flex items-center justify-center font-bold mb-4 font-mono">
                01
              </div>
              <h4 className="font-serif text-xl font-bold text-dark-espresso mb-2">
                Ethical Micro-Lot Sourcing
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                We know the names of the farmers who cultivate our coffee beans. From high-altitude farms in Yirgacheffe to Huila, we pay premium rates to support regenerative farming practices.
              </p>
            </div>

            <div className="p-8 bg-[#FAF7F2] border border-warm-border">
              <div className="w-10 h-10 bg-dark-espresso text-primary flex items-center justify-center font-bold mb-4 font-mono">
                02
              </div>
              <h4 className="font-serif text-xl font-bold text-dark-espresso mb-2">
                Traditional Chai Craft
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                No artificial syrups, powders, or shortcuts. Our spiced chai concentrates are simmered in small batches with whole organic green cardamoms, cinnamon quills, black peppercorns, and freshly grated ginger.
              </p>
            </div>

            <div className="p-8 bg-[#FAF7F2] border border-warm-border">
              <div className="w-10 h-10 bg-dark-espresso text-primary flex items-center justify-center font-bold mb-4 font-mono">
                03
              </div>
              <h4 className="font-serif text-xl font-bold text-dark-espresso mb-2">
                Hospitality First
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                Whether you drop in for a five-minute takeaway cortado or reserve a booth for an anniversary dinner, our team strives to make every visitor feel genuinely valued and at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Invitation */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4">
        <h3 className="font-serif text-3xl font-bold text-dark-espresso mb-4">
          Come Experience the Atmosphere
        </h3>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
          We are open seven days a week at 1428 Ocean Avenue in Santa Monica. Walk-ins are always welcomed at our coffee bar, and dining tables can be reserved in advance.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/reservations"
            className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-[#EAA95E] transition-colors border border-primary-container"
          >
            Book a Table
          </Link>
          <Link
            to="/contact"
            className="bg-white text-dark-espresso border border-warm-border font-bold text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-stone-50 transition-colors"
          >
            Find Our Cafe
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
