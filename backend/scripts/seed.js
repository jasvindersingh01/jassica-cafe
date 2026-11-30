const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { connectDB } = require('../config/db');
const {
  TableRepo,
  MenuItemRepo,
  UserRepo,
  SettingRepo
} = require('../services/repository');

const defaultTables = [
  { tableNumber: '1', capacity: 2, section: 'Window Patio', isActive: true, description: 'Sunlit window seating overlooking Ocean Ave' },
  { tableNumber: '2', capacity: 2, section: 'Window Patio', isActive: true, description: 'Bistro two-top by the patio planters' },
  { tableNumber: '3', capacity: 2, section: 'Espresso Lounge', isActive: true, description: 'Cozy armchairs adjacent to the brew bar' },
  { tableNumber: '4', capacity: 4, section: 'Main Dining', isActive: true, description: 'Central hardwood four-top table' },
  { tableNumber: '5', capacity: 4, section: 'Main Dining', isActive: true, description: 'Main dining table near library wall' },
  { tableNumber: '6', capacity: 4, section: 'Main Dining', isActive: true, description: 'Mid-room table under warm pendant lamps' },
  { tableNumber: '7', capacity: 6, section: 'Private Booth', isActive: true, description: 'Spacious leather-cushioned banquette booth' },
  { tableNumber: '8', capacity: 6, section: 'Main Dining', isActive: true, description: 'Large communal family table' },
  { tableNumber: '9', capacity: 8, section: 'Private Booth', isActive: true, description: 'Corner velvet alcove for celebratory parties' },
  { tableNumber: '10', capacity: 4, section: 'Espresso Lounge', isActive: true, description: 'Lounge quad table with natural wood finish' }
];

const defaultMenuItems = [
  // Hot Coffee
  {
    name: 'Oat Cortado',
    category: 'Hot Coffee',
    price: 6.25,
    description: 'Double ristretto pulled over smoked muscovado syrup and velvety steamed oat milk.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian', 'Vegan']
  },
  {
    name: 'House Pour-Over',
    category: 'Hot Coffee',
    price: 5.50,
    description: 'Washed Ethiopian heirloom beans roasted in Los Angeles with bright bergamot and cocoa notes.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian', 'Vegan']
  },
  {
    name: 'Espresso Macchiato',
    category: 'Hot Coffee',
    price: 4.75,
    description: 'Double shot of dark-roast espresso marked with a dollop of micro-textured whole milk.',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian']
  },
  {
    name: 'Sea Salt Caramel Latte',
    category: 'Hot Coffee',
    price: 6.50,
    description: 'Slow-cooked Madagascar vanilla caramel folded into espresso and dusted with hand-harvested flaky sea salt.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },

  // Cold Coffee
  {
    name: 'Sesame Cold Brew',
    category: 'Cold Coffee',
    price: 6.75,
    description: '18-hour slow-steeped cold brew crowned with roasted black sesame sweet cream foam.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Vanilla Bean Iced Draft',
    category: 'Cold Coffee',
    price: 6.00,
    description: 'Nitrogen-infused cold brew infused with organic vanilla bean caviar over clear crystal ice.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian', 'Vegan']
  },
  {
    name: 'Iced Spanish Latte',
    category: 'Cold Coffee',
    price: 6.75,
    description: 'Espresso poured over chilled sweetened condensed milk and topped with organic whole milk.',
    image: 'https://images.unsplash.com/photo-1530373239216-4a5b08eb25a6?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },

  // Tea & Chai
  {
    name: 'Cardamom Masala Chai',
    category: 'Tea & Chai',
    price: 6.50,
    description: 'Slow-simmered Assam black tea with crushed green cardamom, fresh ginger root, and whole cloves.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Dirty Espresso Chai',
    category: 'Tea & Chai',
    price: 7.25,
    description: 'Our house masala chai concentrate layered with a double shot of dark-roast espresso, hot or iced.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Rose & Saffron Chai',
    category: 'Tea & Chai',
    price: 6.75,
    description: 'Velvety Kashmiri-inspired milk tea infused with saffron threads, Damascus rosewater, and pistachios.',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },

  // Refreshing Beverages
  {
    name: 'Blood Orange Botanical Tonic',
    category: 'Refreshing Beverages',
    price: 7.00,
    description: 'Sparkling botanical tonic, fresh California blood orange juice, yuzu zest, and a rosemary sprig.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian', 'Vegan']
  },
  {
    name: 'Ceremonial Matcha Cold Foam',
    category: 'Refreshing Beverages',
    price: 6.75,
    description: 'Ceremonial Uji matcha whisked over coconut water and topped with salted vanilla cold foam.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Ginger Peach Sparkling Iced Tea',
    category: 'Refreshing Beverages',
    price: 5.75,
    description: 'Cold-brewed Ceylon peach tea muddled with young ginger and effervescent sparkling soda.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian', 'Vegan']
  },

  // Breakfast
  {
    name: 'Brioche Egg & Aged Cheddar Bun',
    category: 'Breakfast',
    price: 11.50,
    description: 'Soft scrambled pasture-raised eggs, sharp Vermont cheddar, chives, and caramelized shallot aioli on toasted brioche.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Avocado Tartine with Soft Egg',
    category: 'Breakfast',
    price: 13.00,
    description: 'Hass avocado on thick-sliced rustic sourdough, marinated heirloom cherry tomatoes, Aleppo chili, and a 6-minute jammy egg.',
    image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Overnight Chia Pudding & Wild Berries',
    category: 'Breakfast',
    price: 9.50,
    description: 'Almond milk-infused chia seed pudding layered with berry compote, house roasted granola, and raw honeycomb.',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian', 'Gluten-Free']
  },

  // Burgers
  {
    name: 'Jassica Wagyu Smash Burger',
    category: 'Burgers',
    price: 16.50,
    description: 'Twin smash wagyu patties, melted American cheese, charred scallion remoulade, dill pickles, and grilled onion on potato bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: []
  },
  {
    name: 'Spiced Buttermilk Crispy Chicken Burger',
    category: 'Burgers',
    price: 15.00,
    description: 'Golden fried chicken breast tossed in hot honey dust, tangy house slaw, and pickle chips on toasted sesame bun.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: []
  },
  {
    name: 'Crispy Halloumi & Portobello Burger',
    category: 'Burgers',
    price: 14.50,
    description: 'Seared Mediterranean halloumi, roasted balsamic portobello cap, arugula, and basil pesto on brioche.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian']
  },

  // Sandwiches
  {
    name: 'Truffle Mushroom Melt Panini',
    category: 'Sandwiches',
    price: 14.00,
    description: 'Roasted cremini mushrooms, fontina, gruyere, white truffle glaze, and thyme on toasted sourdough batard.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Prosciutto & Burrata Focaccia',
    category: 'Sandwiches',
    price: 16.00,
    description: 'Aged Prosciutto di Parma, creamy pugliese burrata, slow-roasted roma tomatoes, and extra virgin olive oil on rosemary focaccia.',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: []
  },

  // Pizza
  {
    name: 'Wood-Fired Margherita D.O.P.',
    category: 'Pizza',
    price: 17.50,
    description: 'San Marzano tomato coulis, fresh fior di latte mozzarella, whole leaf sweet basil, and Ligurian olive oil.',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Spicy Soppressata & Hot Honey Pizza',
    category: 'Pizza',
    price: 19.50,
    description: 'Handcrafted artisan crust, cured spicy soppressata, chili flakes, mozzarella, and a generous drizzle of Mike’s hot honey.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: []
  },

  // Pasta
  {
    name: 'Cacio e Pepe Rigatoni',
    category: 'Pasta',
    price: 18.00,
    description: 'Bronze-cut rigatoni tossed with freshly cracked black tellicherry peppercorns and 24-month aged Pecorino Romano.',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d628164f?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Wild Mushroom Truffle Tagliatelle',
    category: 'Pasta',
    price: 21.00,
    description: 'Fresh egg tagliatelle with pan-seared chanterelle mushrooms, garlic, white wine, thyme, and winter truffle butter.',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian']
  },

  // Fries & Snacks
  {
    name: 'Parmesan Truffle Herb Fries',
    category: 'Fries & Snacks',
    price: 9.50,
    description: 'Double-cooked Russet potato fries tossed in aromatic truffle oil, grated parmesan, fresh parsley, and garlic aioli.',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Charred Shishito Peppers',
    category: 'Fries & Snacks',
    price: 8.50,
    description: 'Wok-blistered shishito peppers seasoned with smoked Maldon salt crystals and served with yuzu dipping sauce.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free']
  },

  // Desserts
  {
    name: 'Warm Espresso Tiramisu',
    category: 'Desserts',
    price: 10.00,
    description: 'Savoiardi ladyfingers soaked in our single-origin espresso and dark rum, layered with silky mascarpone zabaglione and cocoa.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Salted Brown Butter Basque Cheesecake',
    category: 'Desserts',
    price: 9.50,
    description: 'Caramelized burnt-top crust with an ultra-creamy, molten vanilla core and flaky salt drizzle.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: true,
    dietary: ['Vegetarian']
  },
  {
    name: 'Warm Pistachio Brioche Knot',
    category: 'Desserts',
    price: 7.50,
    description: 'Cardamom-scented braided sweet pastry filled with roasted Bronte pistachio praline and orange blossom glaze.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    isPopular: false,
    dietary: ['Vegetarian']
  }
];

const seedDatabase = async () => {
  console.log('[Seed] Initializing database connection...');
  await connectDB();

  // 1. Seed Admin User
  const adminEmail = 'admin@jassica.com';
  const existingAdmin = await UserRepo.findOne({ email: adminEmail });
  if (!existingAdmin) {
    console.log('[Seed] Creating default admin user (admin@jassica.com / admin123)...');
    await UserRepo.create({
      username: 'admin',
      email: adminEmail,
      password: 'admin123',
      role: 'admin'
    });
    console.log('[Seed] Admin user created.');
  } else {
    console.log('[Seed] Admin user already exists.');
  }

  // 2. Seed Tables
  const tableCount = await TableRepo.count({});
  if (tableCount === 0) {
    console.log('[Seed] Seeding cafe dining tables...');
    for (const t of defaultTables) {
      await TableRepo.create(t);
    }
    console.log(`[Seed] Seeded ${defaultTables.length} tables.`);
  } else {
    console.log(`[Seed] ${tableCount} tables already in database.`);
  }

  // 3. Seed Menu Items
  const menuCount = await MenuItemRepo.count({});
  if (menuCount === 0) {
    console.log('[Seed] Seeding full cafe food & drink menu...');
    for (const item of defaultMenuItems) {
      await MenuItemRepo.create(item);
    }
    console.log(`[Seed] Seeded ${defaultMenuItems.length} menu items across all categories.`);
  } else {
    console.log(`[Seed] ${menuCount} menu items already in database.`);
  }

  // 4. Seed Settings
  await SettingRepo.set('reservationDuration', 60);
  await SettingRepo.set('openingHours', {
    openTime: '07:00',
    closeTime: '22:00',
    intervalMinutes: 30
  });
  await SettingRepo.set('cafeContact', {
    name: 'JASSICA',
    phone: '(310) 555-0192',
    email: 'hello@jassicacafe.com',
    address: '1428 Ocean Avenue, Santa Monica, CA 90401',
    notificationEmail: 'owner@jassicacafe.com'
  });
  console.log('[Seed] Cafe settings established.');

  console.log('[Seed] Seeding completed successfully!');
};

if (require.main === module) {
  seedDatabase().then(() => {
    process.exit(0);
  }).catch(err => {
    console.error('[Seed Error]:', err);
    process.exit(1);
  });
}

module.exports = { seedDatabase };
