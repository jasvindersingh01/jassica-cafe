/**
 * Unified Repository Layer that seamlessly routes operations to either Mongoose (MongoDB)
 * or NeDB (Embedded persistent storage) depending on database availability.
 */
const { getDbMode } = require('../config/db');
const TableModel = require('../models/Table');
const ReservationModel = require('../models/Reservation');
const MenuItemModel = require('../models/MenuItem');
const UserModel = require('../models/User');
const SettingModel = require('../models/Setting');
const ContactMessageModel = require('../models/ContactMessage');
const bcrypt = require('bcryptjs');

// Helper to normalize document IDs
const normalize = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  if (obj._id) obj.id = obj._id.toString();
  return obj;
};

// ----------------- TABLES REPO -----------------
const TableRepo = {
  async find(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const docs = await TableModel.find(query).sort({ tableNumber: 1 });
      return docs.map(normalize);
    }
    const docs = await fallbackDb.tables.find(query).sort({ tableNumber: 1 });
    return docs.map(normalize);
  },

  async findById(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await TableModel.findById(id);
      return normalize(doc);
    }
    const doc = await fallbackDb.tables.findOne({ _id: id });
    return normalize(doc);
  },

  async findOne(query) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await TableModel.findOne(query);
      return normalize(doc);
    }
    const doc = await fallbackDb.tables.findOne(query);
    return normalize(doc);
  },

  async create(data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await TableModel.create(data);
      return normalize(doc);
    }
    const doc = await fallbackDb.tables.insert({ ...data, createdAt: new Date(), updatedAt: new Date() });
    return normalize(doc);
  },

  async updateById(id, data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await TableModel.findByIdAndUpdate(id, data, { new: true });
      return normalize(doc);
    }
    await fallbackDb.tables.update({ _id: id }, { $set: { ...data, updatedAt: new Date() } });
    const doc = await fallbackDb.tables.findOne({ _id: id });
    return normalize(doc);
  },

  async deleteById(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      return await TableModel.findByIdAndDelete(id);
    }
    return await fallbackDb.tables.remove({ _id: id });
  },

  async count(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) return await TableModel.countDocuments(query);
    return await fallbackDb.tables.count(query);
  }
};

// ----------------- RESERVATIONS REPO -----------------
const ReservationRepo = {
  async find(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const docs = await ReservationModel.find(query).sort({ startTime: -1 });
      return docs.map(normalize);
    }
    const docs = await fallbackDb.reservations.find(query).sort({ startTime: -1 });
    return docs.map(normalize);
  },

  async findOne(query) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await ReservationModel.findOne(query);
      return normalize(doc);
    }
    const doc = await fallbackDb.reservations.findOne(query);
    return normalize(doc);
  },

  async findById(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await ReservationModel.findById(id);
      return normalize(doc);
    }
    const doc = await fallbackDb.reservations.findOne({ _id: id });
    return normalize(doc);
  },

  async create(data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await ReservationModel.create(data);
      return normalize(doc);
    }
    const doc = await fallbackDb.reservations.insert({ ...data, createdAt: new Date(), updatedAt: new Date() });
    return normalize(doc);
  },

  async updateById(id, data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await ReservationModel.findByIdAndUpdate(id, data, { new: true });
      return normalize(doc);
    }
    await fallbackDb.reservations.update({ _id: id }, { $set: { ...data, updatedAt: new Date() } });
    const doc = await fallbackDb.reservations.findOne({ _id: id });
    return normalize(doc);
  },

  async count(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) return await ReservationModel.countDocuments(query);
    return await fallbackDb.reservations.count(query);
  }
};

// ----------------- MENU ITEMS REPO -----------------
const MenuItemRepo = {
  async find(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const docs = await MenuItemModel.find(query).sort({ category: 1, name: 1 });
      return docs.map(normalize);
    }
    const docs = await fallbackDb.menuItems.find(query).sort({ category: 1, name: 1 });
    return docs.map(normalize);
  },

  async findById(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await MenuItemModel.findById(id);
      return normalize(doc);
    }
    const doc = await fallbackDb.menuItems.findOne({ _id: id });
    return normalize(doc);
  },

  async create(data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await MenuItemModel.create(data);
      return normalize(doc);
    }
    const doc = await fallbackDb.menuItems.insert({ ...data, createdAt: new Date(), updatedAt: new Date() });
    return normalize(doc);
  },

  async updateById(id, data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await MenuItemModel.findByIdAndUpdate(id, data, { new: true });
      return normalize(doc);
    }
    await fallbackDb.menuItems.update({ _id: id }, { $set: { ...data, updatedAt: new Date() } });
    const doc = await fallbackDb.menuItems.findOne({ _id: id });
    return normalize(doc);
  },

  async deleteById(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      return await MenuItemModel.findByIdAndDelete(id);
    }
    return await fallbackDb.menuItems.remove({ _id: id });
  },

  async count(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) return await MenuItemModel.countDocuments(query);
    return await fallbackDb.menuItems.count(query);
  }
};

// ----------------- USERS REPO -----------------
const UserRepo = {
  async findOne(query) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await UserModel.findOne(query);
      return normalize(doc);
    }
    const doc = await fallbackDb.users.findOne(query);
    return normalize(doc);
  },

  async findById(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await UserModel.findById(id).select('-password');
      return normalize(doc);
    }
    const doc = await fallbackDb.users.findOne({ _id: id });
    if (!doc) return null;
    const { password, ...rest } = doc;
    return normalize(rest);
  },

  async create(data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await UserModel.create(data);
      return normalize(doc);
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const doc = await fallbackDb.users.insert({
      ...data,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return normalize(doc);
  },

  async count(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) return await UserModel.countDocuments(query);
    return await fallbackDb.users.count(query);
  }
};

// ----------------- SETTINGS REPO -----------------
const SettingRepo = {
  async get(key, defaultValue = null) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await SettingModel.findOne({ key });
      return doc ? doc.value : defaultValue;
    }
    const doc = await fallbackDb.settings.findOne({ key });
    return doc ? doc.value : defaultValue;
  },

  async set(key, value) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await SettingModel.findOneAndUpdate(
        { key },
        { key, value },
        { upsert: true, new: true }
      );
      return doc.value;
    }
    await fallbackDb.settings.update(
      { key },
      { $set: { key, value, updatedAt: new Date() } },
      { upsert: true }
    );
    return value;
  },

  async getAll() {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    let docs = [];
    if (isMongooseConnected) {
      docs = await SettingModel.find({});
    } else {
      docs = await fallbackDb.settings.find({});
    }
    const map = {};
    docs.forEach(d => { map[d.key] = d.value; });
    return map;
  }
};

// ----------------- CONTACT MESSAGES REPO -----------------
const ContactRepo = {
  async create(data) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const doc = await ContactMessageModel.create(data);
      return normalize(doc);
    }
    const doc = await fallbackDb.contactMessages.insert({
      ...data,
      isRead: false,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return normalize(doc);
  },

  async find(query = {}) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      const docs = await ContactMessageModel.find(query).sort({ createdAt: -1 });
      return docs.map(normalize);
    }
    const docs = await fallbackDb.contactMessages.find(query).sort({ createdAt: -1 });
    return docs.map(normalize);
  },

  async markAsRead(id) {
    const { isMongooseConnected, fallbackDb } = getDbMode();
    if (isMongooseConnected) {
      return await ContactMessageModel.findByIdAndUpdate(id, { isRead: true }, { new: true });
    }
    await fallbackDb.contactMessages.update({ _id: id }, { $set: { isRead: true } });
    return await fallbackDb.contactMessages.findOne({ _id: id });
  }
};

module.exports = {
  TableRepo,
  ReservationRepo,
  MenuItemRepo,
  UserRepo,
  SettingRepo,
  ContactRepo
};
