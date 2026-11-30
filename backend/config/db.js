const mongoose = require('mongoose');
const Datastore = require('nedb-promises');
const path = require('path');
const fs = require('fs');

let isMongooseConnected = false;
let connectionPromise = null;

// Initialize embedded fallback immediately so repos never see null
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const fallbackDb = {
  tables: Datastore.create({ filename: path.join(dataDir, 'tables.db'), autoload: true }),
  reservations: Datastore.create({ filename: path.join(dataDir, 'reservations.db'), autoload: true }),
  menuItems: Datastore.create({ filename: path.join(dataDir, 'menuItems.db'), autoload: true }),
  users: Datastore.create({ filename: path.join(dataDir, 'users.db'), autoload: true }),
  settings: Datastore.create({ filename: path.join(dataDir, 'settings.db'), autoload: true }),
  contactMessages: Datastore.create({ filename: path.join(dataDir, 'contactMessages.db'), autoload: true })
};

const connectDB = async () => {
  if (connectionPromise) return connectionPromise;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jassica_cafe';

  connectionPromise = (async () => {
    try {
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 1500,
        connectTimeoutMS: 1500
      });
      isMongooseConnected = true;
      console.log(`[Database] MongoDB Connected via Mongoose: ${conn.connection.host}`);
      return { type: 'mongoose', conn };
    } catch (err) {
      console.warn(`[Database] External MongoDB connection unavailable (${err.message}). Using local embedded document datastore (NeDB)...`);
      isMongooseConnected = false;
      return { type: 'nedb', db: fallbackDb };
    }
  })();

  return connectionPromise;
};

const getDbMode = () => ({
  isMongooseConnected,
  fallbackDb
});

module.exports = {
  connectDB,
  getDbMode,
  fallbackDb
};
