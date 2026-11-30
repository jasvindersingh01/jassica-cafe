import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/api';
import {
  Calendar,
  Utensils,
  LayoutGrid,
  Settings,
  Mail,
  LogOut,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const { adminUser, login, logout } = useAuth();

  // Login form state
  const [email, setEmail] = useState('admin@jassica.com');
  const [password, setPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Active tab state
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'reservations' | 'tables' | 'menu' | 'settings' | 'messages'

  // Dashboard Data
  const [stats, setStats] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [tables, setTables] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [settings, setSettings] = useState({});
  const [messages, setMessages] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // Reservation Filters
  const [resStatusFilter, setResStatusFilter] = useState('all');
  const [resSearch, setResSearch] = useState('');

  // Table Modal/Form state
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);
  const [tableForm, setTableForm] = useState({
    tableNumber: '',
    capacity: 4,
    section: 'Main Dining',
    isActive: true,
    description: ''
  });

  // Menu Modal/Form state
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [editingMenuItem, setEditingMenuItem] = useState(null);
  const [menuForm, setMenuForm] = useState({
    name: '',
    category: 'Hot Coffee',
    price: 6.00,
    description: '',
    image: '',
    isAvailable: true,
    isPopular: false
  });

  // Settings Form state
  const [settingsForm, setSettingsForm] = useState({
    reservationDuration: 60,
    notificationEmail: 'owner@jassicacafe.com',
    openTime: '07:00',
    closeTime: '22:00'
  });
  const [savingSettings, setSavingSettings] = useState(false);

  // Load data when authenticated
  useEffect(() => {
    if (adminUser) {
      loadAllDashboardData();
    }
  }, [adminUser]);

  const loadAllDashboardData = async () => {
    setLoadingData(true);
    try {
      const [statsRes, resRes, tablesRes, menuRes, settingsRes, msgRes] = await Promise.all([
        adminService.getStats(),
        adminService.getReservations(),
        adminService.getTables(),
        adminService.getMenuItems ? adminService.getMenuItems() : fetch('/api/menu').then(r => r.json()),
        adminService.getSettings(),
        adminService.getContactMessages()
      ]);

      if (statsRes.data?.data) setStats(statsRes.data.data);
      if (resRes.data?.data) setReservations(resRes.data.data);
      if (tablesRes.data?.data) setTables(tablesRes.data.data);
      if (menuRes.data ? menuRes.data.data : menuRes) {
        setMenuItems(menuRes.data ? menuRes.data.data : menuRes.data || []);
      }
      if (settingsRes.data?.data) {
        const s = settingsRes.data.data;
        setSettings(s);
        setSettingsForm({
          reservationDuration: s.reservationDuration || 60,
          notificationEmail: s.cafeContact?.notificationEmail || 'owner@jassicacafe.com',
          openTime: s.openingHours?.openTime || '07:00',
          closeTime: s.openingHours?.closeTime || '22:00'
        });
      }
      if (msgRes.data?.data) setMessages(msgRes.data.data);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoggingIn(true);
      setLoginError('');
      await login(email, password);
    } catch (err) {
      setLoginError(err.response?.data?.message || 'Invalid administrator credentials');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleStatusChange = async (reservationId, newStatus) => {
    try {
      await adminService.updateReservationStatus(reservationId, newStatus);
      loadAllDashboardData();
    } catch (err) {
      alert('Could not update reservation status.');
    }
  };

  // ----------------- TABLE HANDLERS -----------------
  const openNewTableModal = () => {
    setEditingTable(null);
    setTableForm({
      tableNumber: '',
      capacity: 4,
      section: 'Main Dining',
      isActive: true,
      description: ''
    });
    setTableModalOpen(true);
  };

  const handleSaveTable = async (e) => {
    e.preventDefault();
    try {
      if (editingTable) {
        await adminService.updateTable(editingTable.id || editingTable._id, tableForm);
      } else {
        await adminService.createTable(tableForm);
      }
      setTableModalOpen(false);
      loadAllDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save table.');
    }
  };

  const handleDeleteTable = async (tableId) => {
    if (!window.confirm('Delete this dining table?')) return;
    try {
      await adminService.deleteTable(tableId);
      loadAllDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete table');
    }
  };

  // ----------------- MENU ITEM HANDLERS -----------------
  const openNewMenuModal = () => {
    setEditingMenuItem(null);
    setMenuForm({
      name: '',
      category: 'Hot Coffee',
      price: 6.00,
      description: '',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      isAvailable: true,
      isPopular: false
    });
    setMenuModalOpen(true);
  };

  const openEditMenuModal = (item) => {
    setEditingMenuItem(item);
    setMenuForm({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      image: item.image,
      isAvailable: item.isAvailable,
      isPopular: item.isPopular
    });
    setMenuModalOpen(true);
  };

  const handleSaveMenuItem = async (e) => {
    e.preventDefault();
    try {
      if (editingMenuItem) {
        await fetch(`/api/menu/${editingMenuItem.id || editingMenuItem._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('jassica_admin_token')}`
          },
          body: JSON.stringify(menuForm)
        });
      } else {
        await fetch('/api/menu', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('jassica_admin_token')}`
          },
          body: JSON.stringify(menuForm)
        });
      }
      setMenuModalOpen(false);
      loadAllDashboardData();
    } catch (err) {
      alert('Error saving menu item.');
    }
  };

  const handleDeleteMenuItem = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    try {
      await fetch(`/api/menu/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('jassica_admin_token')}`
        }
      });
      loadAllDashboardData();
    } catch (err) {
      alert('Error deleting menu item.');
    }
  };

  // ----------------- SETTINGS HANDLER -----------------
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      setSavingSettings(true);
      await adminService.updateSettings({
        reservationDuration: Number(settingsForm.reservationDuration),
        openingHours: {
          openTime: settingsForm.openTime,
          closeTime: settingsForm.closeTime,
          intervalMinutes: 30
        },
        cafeContact: {
          ...settings.cafeContact,
          notificationEmail: settingsForm.notificationEmail
        }
      });
      alert('Settings updated successfully!');
      loadAllDashboardData();
    } catch (err) {
      alert('Failed to update settings');
    } finally {
      setSavingSettings(false);
    }
  };

  // ----------------- LOGIN SCREEN -----------------
  if (!adminUser) {
    return (
      <div className="bg-[#FAF7F2] min-h-screen py-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-warm-border p-8 shadow-md">
          <div className="text-center space-y-2 mb-8">
            <div className="w-12 h-12 bg-dark-espresso text-primary font-serif font-bold text-2xl mx-auto flex items-center justify-center">
              J
            </div>
            <h1 className="font-serif text-2xl font-bold text-dark-espresso">
              Jassica Staff Portal
            </h1>
            <p className="text-xs text-stone-500">
              Sign in with administrative credentials to manage tables, bookings and menu items.
            </p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso font-mono"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loggingIn}
                className="w-full bg-dark-espresso text-primary font-bold text-xs uppercase tracking-widest py-3.5 border border-primary/30 hover:bg-stone-900 transition-colors shadow-sm"
              >
                {loggingIn ? 'Authenticating...' : 'Sign In to Dashboard'}
              </button>
            </div>

            <div className="text-[11px] text-stone-400 text-center pt-2">
              Default demo credentials: <span className="font-mono text-dark-espresso">admin@jassica.com</span> / <span className="font-mono text-dark-espresso">admin123</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ----------------- DASHBOARD TABS -----------------
  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* Top Admin Header Bar */}
      <div className="bg-dark-espresso text-white border-b border-[#352F2A] px-4 sm:px-8 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary text-dark-espresso font-serif font-bold text-lg flex items-center justify-center">
            J
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-primary">JASSICA &mdash; Management Panel</h1>
            <span className="text-[11px] text-stone-400 font-mono">Logged in as {adminUser.email}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadAllDashboardData}
            disabled={loadingData}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#241F19] hover:bg-[#352F2A] text-xs font-mono text-stone-300 border border-stone-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/60 hover:bg-red-900 text-red-200 text-xs uppercase font-bold tracking-wider border border-red-800 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-warm-border px-4 sm:px-8 overflow-x-auto">
        <div className="flex space-x-1 min-w-max">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutGrid },
            { id: 'reservations', label: 'Reservations', icon: Calendar },
            { id: 'tables', label: 'Dining Tables', icon: LayoutGrid },
            { id: 'menu', label: 'Menu Catalog', icon: Utensils },
            { id: 'settings', label: 'Cafe Settings', icon: Settings },
            { id: 'messages', label: 'Inquiries', icon: Mail }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-dark-espresso text-dark-espresso font-extrabold'
                    : 'border-transparent text-stone-500 hover:text-dark-espresso'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ================= 1. OVERVIEW TAB ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white border border-warm-border p-5 shadow-sm">
                <span className="text-xs uppercase font-bold text-stone-500 tracking-wider">Total Bookings</span>
                <div className="font-mono text-3xl font-bold text-dark-espresso mt-2">
                  {stats?.totalReservations ?? 0}
                </div>
                <span className="text-[11px] text-green-700 font-medium">All time reservations</span>
              </div>

              <div className="bg-white border border-warm-border p-5 shadow-sm">
                <span className="text-xs uppercase font-bold text-stone-500 tracking-wider">Confirmed</span>
                <div className="font-mono text-3xl font-bold text-dark-espresso mt-2">
                  {stats?.confirmedCount ?? 0}
                </div>
                <span className="text-[11px] text-stone-500">Active table bookings</span>
              </div>

              <div className="bg-white border border-warm-border p-5 shadow-sm">
                <span className="text-xs uppercase font-bold text-stone-500 tracking-wider">Dining Tables</span>
                <div className="font-mono text-3xl font-bold text-dark-espresso mt-2">
                  {stats?.totalTables ?? 0}
                </div>
                <span className="text-[11px] text-stone-500">Active cafe capacity</span>
              </div>

              <div className="bg-white border border-warm-border p-5 shadow-sm">
                <span className="text-xs uppercase font-bold text-stone-500 tracking-wider">Menu Offerings</span>
                <div className="font-mono text-3xl font-bold text-dark-espresso mt-2">
                  {stats?.totalMenuItems ?? 0}
                </div>
                <span className="text-[11px] text-stone-500">Food &amp; Beverage items</span>
              </div>
            </div>

            {/* Recent Reservations Table Preview */}
            <div className="bg-white border border-warm-border p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-serif text-xl font-bold text-dark-espresso">
                  Recent Guest Reservations
                </h2>
                <button
                  onClick={() => setActiveTab('reservations')}
                  className="text-xs font-bold uppercase tracking-wider text-primary-container hover:underline"
                >
                  View All &rarr;
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-[#FAF7F2] border-b border-warm-border text-stone-600 uppercase">
                    <tr>
                      <th className="py-2.5 px-3">Booking ID</th>
                      <th className="py-2.5 px-3">Guest Name</th>
                      <th className="py-2.5 px-3">Date &amp; Time</th>
                      <th className="py-2.5 px-3">Party</th>
                      <th className="py-2.5 px-3">Table</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-warm-border">
                    {reservations.slice(0, 5).map(res => (
                      <tr key={res.id || res._id} className="hover:bg-stone-50">
                        <td className="py-3 px-3 font-bold text-dark-espresso">{res.bookingId}</td>
                        <td className="py-3 px-3 font-sans font-medium">{res.customerName}</td>
                        <td className="py-3 px-3">{res.reservationDate} @ {res.reservationTime}</td>
                        <td className="py-3 px-3">{res.guestCount} guests</td>
                        <td className="py-3 px-3">Table {res.tableNumber}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                            res.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            res.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-stone-200 text-stone-800'
                          }`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          {res.status === 'confirmed' && (
                            <button
                              onClick={() => handleStatusChange(res.id || res._id, 'completed')}
                              className="text-stone-700 hover:text-dark-espresso underline font-sans mr-2"
                            >
                              Complete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {reservations.length === 0 && (
                      <tr>
                        <td colSpan="7" className="py-8 text-center text-stone-400">
                          No reservations recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= 2. RESERVATIONS TAB ================= */}
        {activeTab === 'reservations' && (
          <div className="bg-white border border-warm-border p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <h2 className="font-serif text-2xl font-bold text-dark-espresso">
                All Table Bookings
              </h2>

              <div className="flex flex-wrap gap-2 items-center">
                <select
                  value={resStatusFilter}
                  onChange={(e) => setResStatusFilter(e.target.value)}
                  className="bg-[#FAF7F2] border border-warm-border px-3 py-1.5 text-xs font-mono"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <input
                  type="text"
                  placeholder="Search name, email, ID..."
                  value={resSearch}
                  onChange={(e) => setResSearch(e.target.value)}
                  className="bg-[#FAF7F2] border border-warm-border px-3 py-1.5 text-xs text-dark-espresso placeholder-stone-400"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#FAF7F2] border-b border-warm-border text-stone-600 uppercase">
                  <tr>
                    <th className="py-3 px-3">Booking ID</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Date &amp; Time</th>
                    <th className="py-3 px-3">Party</th>
                    <th className="py-3 px-3">Table</th>
                    <th className="py-3 px-3">Special Request</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-warm-border">
                  {reservations
                    .filter(r => resStatusFilter === 'all' || r.status === resStatusFilter)
                    .filter(r => !resSearch || r.customerName.toLowerCase().includes(resSearch.toLowerCase()) || r.bookingId.toLowerCase().includes(resSearch.toLowerCase()))
                    .map(res => (
                      <tr key={res.id || res._id} className="hover:bg-stone-50">
                        <td className="py-3 px-3 font-bold text-dark-espresso">{res.bookingId}</td>
                        <td className="py-3 px-3 font-sans">
                          <div className="font-semibold text-dark-espresso">{res.customerName}</div>
                          <div className="text-stone-400 text-[11px]">{res.customerEmail} &bull; {res.customerPhone}</div>
                        </td>
                        <td className="py-3 px-3">{res.reservationDate} @ {res.reservationTime}</td>
                        <td className="py-3 px-3">{res.guestCount} guests</td>
                        <td className="py-3 px-3">Table {res.tableNumber} ({res.tableSection})</td>
                        <td className="py-3 px-3 font-sans italic max-w-xs truncate text-stone-600">
                          {res.specialRequest || '&mdash;'}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                            res.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            res.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-stone-200 text-stone-800'
                          }`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right space-x-2 font-sans">
                          {res.status === 'confirmed' && (
                            <>
                              <button
                                onClick={() => handleStatusChange(res.id || res._id, 'completed')}
                                className="text-green-700 hover:text-green-900 font-bold text-[11px] uppercase tracking-wider"
                              >
                                Complete
                              </button>
                              <button
                                onClick={() => handleStatusChange(res.id || res._id, 'cancelled')}
                                className="text-red-700 hover:text-red-900 font-bold text-[11px] uppercase tracking-wider"
                              >
                                Cancel
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= 3. DINING TABLES TAB ================= */}
        {activeTab === 'tables' && (
          <div className="bg-white border border-warm-border p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl font-bold text-dark-espresso">
                  Cafe Dining Tables
                </h2>
                <p className="text-xs text-stone-500">
                  Manage table capacity, sections, and live seating availability.
                </p>
              </div>
              <button
                onClick={openNewTableModal}
                className="bg-dark-espresso text-primary font-bold text-xs uppercase tracking-wider px-4 py-2.5 flex items-center gap-1.5 hover:bg-stone-900"
              >
                <Plus className="w-4 h-4" />
                <span>Add Table</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tables.map(table => (
                <div key={table.id || table._id} className="border border-warm-border p-5 bg-[#FAF7F2] space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-xl font-bold text-dark-espresso block">
                        Table {table.tableNumber}
                      </span>
                      <span className="text-xs uppercase font-bold text-muted-brown">
                        {table.section}
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                      table.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {table.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </div>

                  <div className="text-xs text-stone-600 space-y-1">
                    <div>Seating Capacity: <strong className="text-dark-espresso">{table.capacity} Guests</strong></div>
                    <p className="italic text-stone-500">{table.description || 'Standard cafe seating'}</p>
                  </div>

                  <div className="pt-3 border-t border-warm-border flex justify-end gap-3 text-xs">
                    <button
                      onClick={() => {
                        setEditingTable(table);
                        setTableForm(table);
                        setTableModalOpen(true);
                      }}
                      className="text-stone-700 hover:text-dark-espresso font-semibold uppercase"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTable(table.id || table._id)}
                      className="text-red-700 hover:text-red-900 font-semibold uppercase"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 4. MENU CATALOG TAB ================= */}
        {activeTab === 'menu' && (
          <div className="bg-white border border-warm-border p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl font-bold text-dark-espresso">
                  Menu Items &amp; Pricing
                </h2>
                <p className="text-xs text-stone-500">
                  Update item availability, pricing, ingredients and descriptions.
                </p>
              </div>
              <button
                onClick={openNewMenuModal}
                className="bg-dark-espresso text-primary font-bold text-xs uppercase tracking-wider px-4 py-2.5 flex items-center gap-1.5 hover:bg-stone-900"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#FAF7F2] border-b border-warm-border text-stone-600 uppercase">
                  <tr>
                    <th className="py-3 px-3">Item</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Price</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-warm-border">
                  {menuItems.map(item => (
                    <tr key={item.id || item._id} className="hover:bg-stone-50 font-sans">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-10 h-10 object-cover border border-warm-border" />
                          <div>
                            <div className="font-bold text-dark-espresso">{item.name}</div>
                            <div className="text-xs text-stone-500 line-clamp-1 max-w-md">{item.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono">{item.category}</td>
                      <td className="py-3 px-3 font-mono font-bold text-dark-espresso">${Number(item.price).toFixed(2)}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 text-[10px] uppercase font-mono font-bold ${
                          item.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {item.isAvailable ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right space-x-2 font-mono">
                        <button
                          onClick={() => openEditMenuModal(item)}
                          className="text-stone-700 hover:text-dark-espresso uppercase font-bold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteMenuItem(item.id || item._id)}
                          className="text-red-700 hover:text-red-900 uppercase font-bold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= 5. CAFE SETTINGS TAB ================= */}
        {activeTab === 'settings' && (
          <div className="bg-white border border-warm-border p-8 shadow-sm max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif text-2xl font-bold text-dark-espresso border-b border-warm-border pb-3">
              Cafe &amp; Reservation Configuration
            </h2>

            <form onSubmit={handleSaveSettings} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                  Table Reservation Duration (Minutes)
                </label>
                <input
                  type="number"
                  min="30"
                  max="180"
                  step="15"
                  value={settingsForm.reservationDuration}
                  onChange={(e) => setSettingsForm({ ...settingsForm, reservationDuration: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm font-mono text-dark-espresso"
                />
                <span className="text-[11px] text-stone-500 mt-1 block">
                  Default duration for every confirmed booking (Standard: 60 minutes).
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                  Owner Notification Email
                </label>
                <input
                  type="email"
                  value={settingsForm.notificationEmail}
                  onChange={(e) => setSettingsForm({ ...settingsForm, notificationEmail: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm font-mono text-dark-espresso"
                />
                <span className="text-[11px] text-stone-500 mt-1 block">
                  Instant reservation alerts will be forwarded here.
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Opening Time (24h)
                  </label>
                  <input
                    type="time"
                    value={settingsForm.openTime}
                    onChange={(e) => setSettingsForm({ ...settingsForm, openTime: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm font-mono text-dark-espresso"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Closing Time (24h)
                  </label>
                  <input
                    type="time"
                    value={settingsForm.closeTime}
                    onChange={(e) => setSettingsForm({ ...settingsForm, closeTime: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm font-mono text-dark-espresso"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-warm-border">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-[#EAA95E] border border-primary-container shadow-sm"
                >
                  {savingSettings ? 'Saving...' : 'Save Configuration'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= 6. INQUIRIES TAB ================= */}
        {activeTab === 'messages' && (
          <div className="bg-white border border-warm-border p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-2xl font-bold text-dark-espresso">
              Customer Contact Messages
            </h2>

            <div className="divide-y divide-warm-border">
              {messages.map(msg => (
                <div key={msg.id || msg._id} className="py-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-dark-espresso font-serif text-base block">{msg.subject}</span>
                      <span className="text-xs text-stone-500 font-mono">From: {msg.name} ({msg.email}) {msg.phone ? `&bull; ${msg.phone}` : ''}</span>
                    </div>
                    <span className="text-xs text-stone-400 font-mono">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-stone-700 bg-[#FAF7F2] p-3 border border-warm-border">
                    {msg.message}
                  </p>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="py-12 text-center text-stone-400 font-mono text-xs">
                  No contact messages received yet.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Table Edit/Add Modal */}
      {tableModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-warm-border p-6 max-w-md w-full space-y-4 shadow-xl">
            <h3 className="font-serif text-xl font-bold text-dark-espresso">
              {editingTable ? 'Edit Table' : 'Add New Dining Table'}
            </h3>
            <form onSubmit={handleSaveTable} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-stone-700 uppercase mb-1">Table Number</label>
                <input
                  type="text"
                  required
                  value={tableForm.tableNumber}
                  onChange={(e) => setTableForm({ ...tableForm, tableNumber: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-stone-700 uppercase mb-1">Seating Capacity</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  required
                  value={tableForm.capacity}
                  onChange={(e) => setTableForm({ ...tableForm, capacity: Number(e.target.value) })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-stone-700 uppercase mb-1">Section</label>
                <select
                  value={tableForm.section}
                  onChange={(e) => setTableForm({ ...tableForm, section: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm"
                >
                  <option value="Main Dining">Main Dining</option>
                  <option value="Window Patio">Window Patio</option>
                  <option value="Espresso Lounge">Espresso Lounge</option>
                  <option value="Private Booth">Private Booth</option>
                </select>
              </div>
              <div>
                <label className="block text-stone-700 uppercase mb-1">Description</label>
                <input
                  type="text"
                  value={tableForm.description}
                  onChange={(e) => setTableForm({ ...tableForm, description: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm font-sans"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="tableActive"
                  checked={tableForm.isActive}
                  onChange={(e) => setTableForm({ ...tableForm, isActive: e.target.checked })}
                />
                <label htmlFor="tableActive" className="text-dark-espresso font-sans">Active for Online Reservations</label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-warm-border">
                <button
                  type="button"
                  onClick={() => setTableModalOpen(false)}
                  className="px-4 py-2 border border-warm-border text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-dark-espresso text-primary font-bold uppercase"
                >
                  Save Table
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Menu Item Modal */}
      {menuModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-warm-border p-6 max-w-lg w-full space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <h3 className="font-serif text-xl font-bold text-dark-espresso">
              {editingMenuItem ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h3>
            <form onSubmit={handleSaveMenuItem} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-stone-700 uppercase mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  value={menuForm.name}
                  onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm font-sans"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 uppercase mb-1">Category</label>
                  <select
                    value={menuForm.category}
                    onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm"
                  >
                    {[
                      'Hot Coffee', 'Cold Coffee', 'Tea & Chai', 'Refreshing Beverages',
                      'Breakfast', 'Burgers', 'Sandwiches', 'Pizza', 'Pasta',
                      'Fries & Snacks', 'Desserts'
                    ].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-stone-700 uppercase mb-1">Price ($ USD)</label>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    required
                    value={menuForm.price}
                    onChange={(e) => setMenuForm({ ...menuForm, price: Number(e.target.value) })}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 uppercase mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={menuForm.description}
                  onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm font-sans"
                />
              </div>

              <div>
                <label className="block text-stone-700 uppercase mb-1">Image URL</label>
                <input
                  type="url"
                  required
                  value={menuForm.image}
                  onChange={(e) => setMenuForm({ ...menuForm, image: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3 py-2 text-sm"
                />
              </div>

              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="menuAvailable"
                    checked={menuForm.isAvailable}
                    onChange={(e) => setMenuForm({ ...menuForm, isAvailable: e.target.checked })}
                  />
                  <label htmlFor="menuAvailable" className="text-dark-espresso font-sans">Available in Kitchen</label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="menuPopular"
                    checked={menuForm.isPopular}
                    onChange={(e) => setMenuForm({ ...menuForm, isPopular: e.target.checked })}
                  />
                  <label htmlFor="menuPopular" className="text-dark-espresso font-sans">Highlight as Signature</label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-warm-border">
                <button
                  type="button"
                  onClick={() => setMenuModalOpen(false)}
                  className="px-4 py-2 border border-warm-border text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-dark-espresso text-primary font-bold uppercase"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
