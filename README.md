# JASSICA CAFE &mdash; Full-Stack Restaurant Web Application

A full-stack, production-ready website and automatic table reservation system for **JASSICA**, a neighborhood cafe in Santa Monica, California serving specialty espresso, slow-steeped chai, beverages, and casual dining.

Inspired by premier American neighborhood cafe websites (*Felix Roasting Co.*, *Maman NYC*, *Fox in the Snow*, *Colectivo Coffee*), featuring warm editorial typography, a light-theme cream & espresso palette, natural photography proportions, and zero generic template artifacts.

---

## 🌟 Key Features

### 1. Automatic Table Reservation System
- **Intelligent Table Allocation**: Customers select their date, party size, and desired time slot. The backend automatically selects the optimal table based on capacity and section.
- **Strict Overlapping Prevention**: A booked table is blocked for exactly **60 minutes** (configurable in admin).
- **Exact Boundary Support**: A reservation ending at 8:00 PM frees the table for another booking starting promptly at 8:00 PM.
- **Atomic Concurrency Protection**: High-volume simultaneous booking requests are serialized and processed atomically, guaranteeing zero double-booked tables.
- **Immediate Recheck**: Table availability is re-verified right before booking confirmation.
- **Self-Service Booking Lookup & Cancellation**: Customers can look up their reservation with their `JAS-XXXXX` booking ID and cancel, immediately releasing the table back into the available pool.

### 2. Automated Email Notification Engine
- **Customer Confirmation Email**: Sends an HTML confirmation email styled with Jassica branding, displaying booking ID, date, time, assigned table, duration, and address.
- **Owner Notification Email**: Notifies cafe management (`owner@jassicacafe.com`) immediately whenever a new table reservation is booked.
- **Resilient Fallback**: Automatically switches between production SMTP (Gmail / SendGrid / Resend) and local test email previews without failing the customer's reservation.

### 3. Dynamic Menu System
- Complete category navigation: *Hot Coffee, Cold Coffee, Tea & Chai, Refreshing Beverages, Breakfast, Burgers, Sandwiches, Pizza, Pasta, Fries & Snacks, Desserts*.
- Live search and category filtering with dietary indicators (Vegetarian, Vegan, Gluten-Free).
- Synced dynamically with the database.

### 4. Comprehensive Admin Management Dashboard
- Accessible at `/admin` (Default: `admin@jassica.com` / `admin123`).
- **Overview**: Real-time metrics on total bookings, confirmed seats, active tables, and catalog items.
- **Reservation Control**: View, filter by date/status, search, mark completed, or cancel bookings.
- **Table Management**: Add new tables, update capacity, designate sections (*Main Dining*, *Window Patio*, *Espresso Lounge*, *Private Booth*), or toggle availability.
- **Menu Management**: Create, update prices, edit descriptions, toggle in-stock availability, and flag signature creations.
- **Cafe Settings**: Configure reservation duration (default: 60 minutes), opening/closing hours, and owner notification email.
- **Guest Inquiries**: Review and manage messages submitted via the Contact page.

---

## 🏗️ Project Architecture

```
cafe/
├── backend/
│   ├── config/
│   │   └── db.js                 # Unified database connector (MongoDB + NeDB fallback)
│   ├── controllers/
│   │   ├── adminController.js    # Admin metrics, settings, tables
│   │   ├── menuController.js     # Food & beverage catalog
│   │   └── reservationController.js # Booking creation & lookup
│   ├── middleware/
│   │   └── auth.js               # JWT bearer token verification
│   ├── models/
│   │   ├── Table.js              # Table schema
│   │   ├── Reservation.js        # Reservation schema
│   │   ├── MenuItem.js           # Menu item schema
│   │   ├── User.js               # Admin authentication schema
│   │   ├── Setting.js            # Cafe configuration schema
│   │   └── ContactMessage.js     # Inquiries schema
│   ├── routes/                   # Express REST API routes
│   ├── services/
│   │   ├── emailService.js       # Nodemailer notification templates
│   │   ├── repository.js         # Unified Repository Pattern
│   │   └── reservationEngine.js  # Atomic table allocation engine
│   ├── scripts/
│   │   ├── seed.js               # Initial tables, menu, admin account
│   │   └── test_e2e.js           # Full-stack integration test suite
│   ├── .env                      # Environment variables
│   └── server.js                 # Express server & static asset host
│
└── frontend/
    ├── public/
    │   └── favicon.svg           # Jassica brand emblem
    ├── src/
    │   ├── components/           # Navbar, Footer, UI components
    │   ├── context/              # AuthContext for staff portal
    │   ├── layouts/              # MainLayout with header and footer
    │   ├── pages/
    │   │   ├── Home.jsx          # Hero, story, popular items, testimonials
    │   │   ├── Menu.jsx          # Full category menu with search
    │   │   ├── Reservations.jsx  # Live table reservation booking flow
    │   │   ├── About.jsx         # Cafe background and sourcing
    │   │   ├── Gallery.jsx       # Food, coffee & interior photography
    │   │   ├── Contact.jsx       # Location, hours, interactive map, form
    │   │   └── AdminDashboard.jsx# Full staff management panel
    │   └── services/api.js       # Axios HTTP client
    └── vite.config.js
```

---

## ⚙️ Environment Variables (`backend/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/jassica_cafe
JWT_SECRET=jassica_cafe_super_secret_jwt_key_2026_production
NODE_ENV=production

# Email Settings (SMTP or Resend)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=reservations@jassicacafe.com
SMTP_PASS=your_app_password
SMTP_FROM="Jassica Cafe" <reservations@jassicacafe.com>

# Cafe Owner Notification Email
OWNER_NOTIFICATION_EMAIL=owner@jassicacafe.com

# Cafe Information
CAFE_NAME=JASSICA
CAFE_PHONE=(310) 555-0192
CAFE_EMAIL=hello@jassicacafe.com
CAFE_ADDRESS=1428 Ocean Avenue, Santa Monica, CA 90401
CAFE_TIMEZONE=America/Los_Angeles

# Default Reservation Duration in Minutes
DEFAULT_RESERVATION_DURATION=60
```

---

## 🚀 Getting Started

### 1. Run the Backend & Complete Application

```bash
cd backend
npm install
node server.js
```

The server automatically bootstraps database seeding if empty (10 tables, 30 menu items, default admin user).

- Application & APIs will run on: **http://localhost:5000**
- Health check endpoint: **http://localhost:5000/api/health**

### 2. Frontend Development Mode (Optional)

If developing frontend components independently with Hot Module Replacement:

```bash
cd frontend
npm install
npm run dev
```

Runs on **http://localhost:3000** with reverse proxy to backend port 5000.

### 3. Running Automated E2E Verification

To run the complete automated test suite verifying table concurrency, overlapping booking prevention, boundary checks, and email generation:

```bash
node backend/scripts/test_e2e.js
```

---

## 🔑 Admin Credentials

- **URL**: `http://localhost:5000/admin`
- **Email**: `admin@jassica.com`
- **Password**: `admin123`
