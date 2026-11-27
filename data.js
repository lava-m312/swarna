// ===================== SWARNA SPA - DATA STORE & API CLIENT =====================

// Use relative /api path on Vercel (same domain), localhost:5000 for local dev
const API_BASE_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? 'http://localhost:5000/api'
  : '/api';

const DB = {
  users: [
    { id: 1, name: 'Swarna Admin', email: 'swarna199807', phone: '9999999999', password: 'swarna1998', role: 'admin', profileImage: '', createdAt: '2026-01-01' },
    { id: 2, name: 'Receptionist', email: 'reception@swarnaspa.com', phone: '9888888888', password: 'reception123', role: 'receptionist', profileImage: '', createdAt: '2026-01-15' },
  ],
  services: [
    { id: 1, name: 'Haircut', category: 'Hair', description: 'Professional haircut tailored to your face shape and style preference.', price: 299, discount: 0, duration: 30, gender: 'Unisex', image: 'hair', status: true, rating: 0, reviews: 0, benefits: ['Shape face perfectly', 'Fresh clean look', 'Expert advice'], prep: ['Wash hair before visit'] },
    { id: 2, name: 'Hair Styling', category: 'Hair', description: 'Creative hair styling for any occasion.', price: 499, discount: 0, duration: 45, gender: 'Women', image: 'styling', status: true, rating: 0, reviews: 0, benefits: ['Glamorous look', 'Long lasting hold'], prep: [] },
    { id: 3, name: 'Hair Wash', category: 'Hair', description: 'Deep cleansing hair wash with premium shampoo and conditioning.', price: 199, discount: 0, duration: 20, gender: 'Unisex', image: 'hairwash', status: true, rating: 0, reviews: 0, benefits: ['Clean scalp', 'Refreshing'], prep: [] },
    { id: 4, name: 'Hair Coloring', category: 'Hair', description: 'Full hair coloring with premium ammonia-free colors.', price: 1499, discount: 0, duration: 90, gender: 'Unisex', image: 'coloring', status: true, rating: 0, reviews: 0, benefits: ['Vibrant color', 'Long lasting'], prep: ['Avoid washing 24hrs before'] },
    { id: 5, name: 'Hair Spa', category: 'Hair', description: 'Nourishing hair spa with deep conditioning and scalp massage.', price: 799, discount: 0, duration: 60, gender: 'Unisex', image: 'hairspa', status: true, rating: 0, reviews: 0, benefits: ['Deep nourishment', 'Scalp health'], prep: [] },
    { id: 6, name: 'Beard Trim', category: 'Beard & Grooming', description: 'Precision beard trimming and shaping.', price: 149, discount: 0, duration: 20, gender: 'Men', image: 'beard', status: true, rating: 0, reviews: 0, benefits: ['Sharp look', 'Neat edges'], prep: [] },
    { id: 7, name: 'Clean Shave', category: 'Beard & Grooming', description: 'Traditional hot towel clean shave.', price: 199, discount: 0, duration: 25, gender: 'Men', image: 'shave', status: true, rating: 0, reviews: 0, benefits: ['Ultra-smooth skin', 'Relaxing'], prep: [] },
    { id: 8, name: 'Facial', category: 'Skin & Facial', description: 'Deep cleansing facial for glowing skin.', price: 699, discount: 0, duration: 60, gender: 'Unisex', image: 'facial', status: true, rating: 0, reviews: 0, benefits: ['Glowing skin', 'Deep hydration'], prep: ['No makeup before visit'] },
    { id: 9, name: 'Cleanup', category: 'Skin & Facial', description: 'Quick skin cleanup to refresh your skin.', price: 399, discount: 0, duration: 40, gender: 'Unisex', image: 'cleanup', status: true, rating: 0, reviews: 0, benefits: ['Fresh skin', 'Instant glow'], prep: [] },
    { id: 10, name: 'Manicure', category: 'Nails', description: 'Complete hand care: nail shaping, cuticle care, scrub, massage and polish.', price: 449, discount: 0, duration: 45, gender: 'Women', image: 'manicure', status: true, rating: 0, reviews: 0, benefits: ['Beautiful hands', 'Nail health'], prep: [] },
    { id: 11, name: 'Pedicure', category: 'Nails', description: 'Feet transformation: scrub, soak, massage and nail polish.', price: 549, discount: 0, duration: 60, gender: 'Women', image: 'pedicure', status: true, rating: 0, reviews: 0, benefits: ['Soft feet', 'Relaxing'], prep: [] },
    { id: 12, name: 'Waxing - Full Arms', category: 'Hair Removal', description: 'Smooth full arm waxing with soothing after-wax lotion.', price: 299, discount: 0, duration: 30, gender: 'Women', image: 'waxing', status: true, rating: 0, reviews: 0, benefits: ['Smooth skin', '3-4 weeks hair-free'], prep: ['Hair min 1/4 inch long'] },
    { id: 13, name: 'Threading', category: 'Hair Removal', description: 'Precise eyebrow and upper lip threading.', price: 99, discount: 0, duration: 15, gender: 'Women', image: 'threading', status: true, rating: 0, reviews: 0, benefits: ['Perfect shape', 'Clean finish'], prep: [] },
    { id: 14, name: 'Party Makeup', category: 'Makeup', description: 'Glamorous party makeup with professional products.', price: 1299, discount: 0, duration: 60, gender: 'Women', image: 'partymakeup', status: true, rating: 0, reviews: 0, benefits: ['Long-lasting', 'HD finish'], prep: ['Come with clean face'] },
    { id: 15, name: 'Bridal Makeup', category: 'Makeup', description: 'Dream bridal makeup for your special day.', price: 4999, discount: 0, duration: 180, gender: 'Women', image: 'bridalmakeup', status: true, rating: 0, reviews: 0, benefits: ['All-day lasting', 'Trial included'], prep: ['Book 2 weeks in advance'] },
    { id: 16, name: 'Body Massage', category: 'Massage & Body', description: 'Full body relaxation massage to relieve stress and tension.', price: 999, discount: 0, duration: 60, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Stress relief', 'Muscle relaxation', 'Better sleep'], prep: [] },
    { id: 17, name: 'Swedish Massage', category: 'Massage & Body', description: 'Classic Swedish massage with long flowing strokes for deep relaxation.', price: 1299, discount: 0, duration: 75, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Deep relaxation', 'Improved circulation', 'Pain relief'], prep: [] },
    { id: 18, name: 'Deep Tissue Massage', category: 'Massage & Body', description: 'Intensive deep tissue massage targeting chronic muscle tension.', price: 1499, discount: 0, duration: 90, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Chronic pain relief', 'Muscle recovery', 'Improved mobility'], prep: ['Drink water before'] },
    { id: 19, name: 'Aromatherapy', category: 'Massage & Body', description: 'Therapeutic massage with essential aromatic oils for holistic healing.', price: 1199, discount: 0, duration: 60, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Mood enhancement', 'Stress relief', 'Skin nourishment'], prep: [] },
    { id: 20, name: 'Head & Foot Massage', category: 'Massage & Body', description: 'Soothing head and foot reflexology massage for total relaxation.', price: 599, discount: 0, duration: 45, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Headache relief', 'Improved sleep', 'Reflexology benefits'], prep: [] },
    { id: 21, name: 'Body Scrub & Polish', category: 'Massage & Body', description: 'Exfoliating body scrub and polish for smooth glowing skin.', price: 899, discount: 0, duration: 50, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Dead skin removal', 'Smooth skin', 'Even skin tone'], prep: [] },
  ],
  staff: [
    { id: 1, name: 'Rahul Sharma', specialization: 'Hair Stylist & Grooming', experience: 8, rating: 0, reviews: 0, services: [1,2,3,4,5,6,7], status: true, workingHours: { start: '09:00', end: '19:00' }, daysOff: [0], about: 'Hair stylist specializing in modern cuts and color techniques.' },
    { id: 2, name: 'Ananya Singh', specialization: 'Hair & Beauty Expert', experience: 6, rating: 0, reviews: 0, services: [1,2,3,4,5,8,9,10,11], status: true, workingHours: { start: '10:00', end: '20:00' }, daysOff: [1], about: 'Hair and beauty expert known for transformative makeovers.' },
    { id: 3, name: 'Meera Patel', specialization: 'Skin & Makeup Artist', experience: 5, rating: 0, reviews: 0, services: [8,9,10,11,12,13,14,15], status: true, workingHours: { start: '09:00', end: '18:00' }, daysOff: [0,1], about: 'Certified makeup artist and skincare specialist.' },
  ],
  appointments: [],
  reviews: [],
  coupons: [],
  notifications: [],
  memberships: [
    { id: 1, name: 'Silver', price: 999, duration: 12, discount: 10, color: '#c0c0c0', benefits: ['10% discount on all services', 'Priority booking', 'Birthday surprise'] },
    { id: 2, name: 'Gold', price: 1999, duration: 12, discount: 20, color: '#FFD700', benefits: ['20% discount on all services', 'Priority booking', 'Complimentary hair wash monthly', 'Birthday gift'] },
    { id: 3, name: 'Platinum', price: 2999, duration: 12, discount: 30, color: '#E5E4E2', benefits: ['30% discount on all services', 'Top priority booking', 'Exclusive members-only services', 'Dedicated stylist'] },
  ],
  branches: [
    { id: 1, name: "Swarna's - Koramangala", address: '12, 5th Block, Koramangala, Bangalore - 560034', phone: '+91-80-4567-8901', hours: '9:00 AM - 9:00 PM', lat: 12.9352, lng: 77.6245 },
  ],
  expenses: [],
  attendance: [],
  annualMembers: [],
  businessConfig: {
    name: "Swarna's Unisex Saloon & Spa",
    gstRegistered: true,
    gstin: '29DMUPN1105E1ZY',
    state: 'Karnataka',
    stateCode: '29',
    serviceCategory: 'Group 99972 - Beauty and Physical Well-being Services',
    defaultGstRate: 5,
    cgstRate: 2.5,
    sgstRate: 2.5,
    igstRate: 5.0
  },
  billCounter: 1,
  nextId: { user: 3, appointment: 1001, review: 1, coupon: 1, expense: 1, attendance: 1 },
};

const REQUIRED_SERVICES = [
  { id: 16, name: 'Body Massage', category: 'Massage & Body', description: 'Full body relaxation massage to relieve stress and tension.', price: 999, discount: 0, duration: 60, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Stress relief', 'Muscle relaxation', 'Better sleep'], prep: [] },
  { id: 17, name: 'Swedish Massage', category: 'Massage & Body', description: 'Classic Swedish massage with long flowing strokes for deep relaxation.', price: 1299, discount: 0, duration: 75, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Deep relaxation', 'Improved circulation', 'Pain relief'], prep: [] },
  { id: 18, name: 'Deep Tissue Massage', category: 'Massage & Body', description: 'Intensive deep tissue massage targeting chronic muscle tension.', price: 1499, discount: 0, duration: 90, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Chronic pain relief', 'Muscle recovery', 'Improved mobility'], prep: ['Drink water before'] },
  { id: 19, name: 'Aromatherapy', category: 'Massage & Body', description: 'Therapeutic massage with essential aromatic oils for holistic healing.', price: 1199, discount: 0, duration: 60, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Mood enhancement', 'Stress relief', 'Skin nourishment'], prep: [] },
  { id: 20, name: 'Head & Foot Massage', category: 'Massage & Body', description: 'Soothing head and foot reflexology massage for total relaxation.', price: 599, discount: 0, duration: 45, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Headache relief', 'Improved sleep', 'Reflexology benefits'], prep: [] },
  { id: 21, name: 'Body Scrub & Polish', category: 'Massage & Body', description: 'Exfoliating body scrub and polish for smooth glowing skin.', price: 899, discount: 0, duration: 50, gender: 'Unisex', image: 'massage', status: true, rating: 0, reviews: 0, benefits: ['Dead skin removal', 'Smooth skin', 'Even skin tone'], prep: [] }
];

function ensureMassageServices(){
  if(!DB.services) DB.services = [];
  REQUIRED_SERVICES.forEach(req => {
    const existing = DB.services.find(s => s.name.toLowerCase() === req.name.toLowerCase());
    if(!existing){
      DB.services.push(req);
    }
  });
}

function syncNextAppointmentId() {
  if (!DB.nextId) DB.nextId = { user: 3, appointment: 1001, review: 1, coupon: 1, expense: 1, attendance: 1 };
  const maxExisting = (DB.appointments || []).reduce((max, a) => Math.max(max, Number(a.id) || 0), 1000);
  DB.nextId.appointment = Math.max(Number(DB.nextId.appointment) || 1001, maxExisting + 1);
}

function fixDuplicateAppointmentIds() {
  if (!Array.isArray(DB.appointments) || DB.appointments.length === 0) return;
  const seen = new Map();
  let maxId = DB.appointments.reduce((max, a) => Math.max(max, Number(a.id) || 0), 1000);
  for (const a of DB.appointments) {
    const numId = Number(a.id);
    if (!seen.has(numId)) {
      seen.set(numId, a);
    } else {
      // Duplicate numeric id found! Give the second one a unique number so they don't collide
      maxId++;
      console.warn(`[Deduplicate] Reassigning duplicate appointment id ${a.id} -> ${maxId} (${a.customerName || 'Walk-in'})`);
      a.id = maxId;
    }
  }
}

function saveDB() {
  localStorage.setItem('swarnaDB', JSON.stringify(DB));
}

async function loadDB() {
  try {
    const res = await fetch(`${API_BASE_URL}/db/all`);
    if (res.ok) {
      const data = await res.json();
      if (data.users && data.users.length) DB.users = data.users;
      if (data.services && data.services.length) DB.services = data.services;
      if (data.staff && data.staff.length) DB.staff = data.staff;
      if (data.appointments) DB.appointments = data.appointments;
      if (data.expenses) DB.expenses = data.expenses;
      if (data.attendance) DB.attendance = data.attendance;
      if (data.coupons) DB.coupons = data.coupons;
      if (data.notifications) DB.notifications = data.notifications;
      if (data.memberships && data.memberships.length) DB.memberships = data.memberships;
      if (data.branches && data.branches.length) DB.branches = data.branches;
      if (data.annualMembers) DB.annualMembers = data.annualMembers;
      if (data.businessConfig) DB.businessConfig = data.businessConfig;
      if (data.billCounter) DB.billCounter = data.billCounter;
      ensureMassageServices();
      fixDuplicateAppointmentIds();
      syncNextAppointmentId();
      saveDB();
      return true;
    }
  } catch (err) {
    console.warn('⚠️ Could not connect to Express backend API, using local storage cache.');
  }

  // Fallback to localStorage if API unavailable
  const saved = localStorage.getItem('swarnaDB');
  if (saved) {
    const parsed = JSON.parse(saved);
    const adminUser = parsed.users && parsed.users.find(u => u.role === 'admin');
    if (adminUser && adminUser.email === 'admin@swarnaspa.com') {
      localStorage.removeItem('swarnaDB');
      sessionStorage.removeItem('swarna_session');
      return false;
    }
    if (!parsed.expenses) parsed.expenses = [];
    if (!parsed.attendance) parsed.attendance = [];
    if (!parsed.annualMembers) parsed.annualMembers = [];
    if (!parsed.billCounter) parsed.billCounter = 1;
    Object.assign(DB, parsed);
  }
  ensureMassageServices();
  fixDuplicateAppointmentIds();
  syncNextAppointmentId();
  return false;
}
loadDB();
ensureMassageServices();

let currentUser = null;

async function loginUser(emailOrPhone, password, requiredRole) {
  // Check if account is disabled in memory
  const localMatch = DB.users.find(u =>
    (u.email === emailOrPhone || u.phone === emailOrPhone || u.name.toLowerCase() === emailOrPhone.toLowerCase())
  );
  if (localMatch && localMatch.disabled) {
    return { error: 'This account has been disabled by administrator.' };
  }
  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emailOrPhone, password, role: requiredRole })
    });
    if (res.ok) {
      const data = await res.json();
      currentUser = data.user;
      sessionStorage.setItem('swarna_session', JSON.stringify({ id: currentUser.id, role: currentUser.role }));
      return currentUser;
    } else {
      const err = await res.json();
      if (err.error) return { error: err.error };
    }
  } catch (e) {
    console.warn('API login failed, checking local cache');
  }

  // Fallback
  const user = DB.users.find(u =>
    (u.email === emailOrPhone || u.phone === emailOrPhone || u.name.toLowerCase() === emailOrPhone.toLowerCase()) &&
    u.password === password
  );
  if (!user) return null;
  if (user.disabled) return { error: 'This account has been disabled by administrator.' };
  if (requiredRole && user.role !== requiredRole) return null;
  currentUser = user;
  sessionStorage.setItem('swarna_session', JSON.stringify({ id: user.id, role: user.role }));
  return user;
}

function logoutUser() {
  currentUser = null;
  sessionStorage.removeItem('swarna_session');
  history.replaceState(null, '', window.location.pathname);
}

function restoreSession() {
  const sess = sessionStorage.getItem('swarna_session');
  if (!sess) return null;
  const { id, role } = JSON.parse(sess);
  const user = DB.users.find(u => u.id === id && u.role === role);
  if (user) {
    if (user.disabled) {
      sessionStorage.removeItem('swarna_session');
      currentUser = null;
      return null;
    }
    currentUser = user;
  }
  return user || null;
}

async function registerUser(data) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      const respData = await res.json();
      DB.users.push(respData.user);
      currentUser = respData.user;
      sessionStorage.setItem('swarna_session', JSON.stringify({ id: currentUser.id, role: currentUser.role }));
      saveDB();
      return currentUser;
    } else {
      const errData = await res.json();
      return { error: errData.error || 'Registration failed' };
    }
  } catch (err) {
    if (DB.users.find(u => u.email === data.email)) return { error: 'Email already registered.' };
    if (DB.users.find(u => u.phone === data.phone)) return { error: 'Phone number already registered.' };
    const user = { id: DB.nextId.user++, ...data, role: 'customer', profileImage: '', membership: null, createdAt: new Date().toISOString().split('T')[0] };
    DB.users.push(user);
    saveDB();
    currentUser = user;
    return user;
  }
}

function getDiscountedPrice(service) {
  return service.discount > 0 ? Math.round(service.price * (1 - service.discount / 100)) : service.price;
}

async function applyCoupon(code, amount) {
  try {
    const res = await fetch(`${API_BASE_URL}/coupons/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, amount })
    });
    if (res.ok) {
      return await res.json();
    } else {
      const err = await res.json();
      return { error: err.error };
    }
  } catch (e) {
    const today = new Date().toISOString().split('T')[0];
    const coupon = DB.coupons.find(c => c.code === code && c.status && c.expiryDate >= today && c.startDate <= today);
    if (!coupon) return { error: 'Invalid or expired coupon.' };
    if (amount < coupon.minAmount) return { error: 'Minimum order required: ' + coupon.minAmount };
    let disc = coupon.type === 'flat' ? coupon.discount : Math.round(amount * coupon.discount / 100);
    return { discount: disc, coupon };
  }
}

async function createAppointment(data) {
  try {
    const res = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      const resp = await res.json();
      DB.appointments.push(resp.appointment);
      if (resp.notification) DB.notifications.push(resp.notification);
      saveDB();
      return resp.appointment;
    } else {
      const err = await res.json();
      return { error: err.error || 'Failed to create appointment' };
    }
  } catch (e) {
    const conflict = DB.appointments.find(a =>
      a.staffId === data.staffId && a.date === data.date && a.time === data.time && a.status !== 'Cancelled'
    );
    if (conflict) return { error: 'This slot is already booked. Please choose another time.' };
    const appt = { id: DB.nextId.appointment++, ...data, status: 'Confirmed', paymentStatus: 'Paid', createdAt: new Date().toISOString().split('T')[0] };
    DB.appointments.push(appt);
    DB.notifications.push({ id: Date.now(), userId: data.userId, title: 'Appointment Confirmed!', message: 'Your appointment is confirmed for ' + data.date + ' at ' + data.time + '.', type: 'booking', read: false, createdAt: new Date().toISOString().split('T')[0] });
    saveDB();
    return appt;
  }
}

function getTimeSlots(staffId, date) {
  const staff = DB.staff.find(s => s.id === staffId);
  if (!staff) return [];
  const d = new Date(date);
  const day = d.getDay();
  if (staff.daysOff.includes(day)) return [];
  const slots = [];
  const [startH] = staff.workingHours.start.split(':').map(Number);
  const [endH] = staff.workingHours.end.split(':').map(Number);
  for (let h = startH; h < endH; h++) {
    for (let m = 0; m < 60; m += 30) {
      const time = String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0');
      const booked = DB.appointments.find(a => a.staffId === staffId && a.date === date && a.time === time && a.status !== 'Cancelled');
      slots.push({ time, available: !booked });
    }
  }
  return slots;
}

function getTotalExpenses() {
  return DB.expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
}
function getTotalRevenue() {
  return DB.appointments.filter(a => a.paymentStatus === 'Paid').reduce((s, a) => s + a.amount, 0);
}
function getNetRevenue() {
  return getTotalRevenue() - getTotalExpenses();
}

async function apiAddExpense(expenseData) {
  try {
    const res = await fetch(`${API_BASE_URL}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expenseData)
    });
    if (res.ok) {
      const newExp = await res.json();
      DB.expenses.push(newExp);
      saveDB();
      return newExp;
    }
  } catch (err) {
    console.warn('API error on add expense, adding locally');
  }
  const exp = { id: DB.nextId.expense++, ...expenseData, createdAt: new Date().toISOString().split('T')[0] };
  DB.expenses.push(exp);
  saveDB();
  return exp;
}

async function apiDeleteExpense(id) {
  try {
    await fetch(`${API_BASE_URL}/expenses/${id}`, { method: 'DELETE' });
  } catch (err) {
    console.warn('API delete expense failed, removing locally');
  }
  DB.expenses = DB.expenses.filter(e => e.id !== id);
  saveDB();
}

async function apiAddAttendance(data) {
  try {
    const res = await fetch(`${API_BASE_URL}/attendance`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      const rec = await res.json();
      DB.attendance.push(rec);
      saveDB();
      return rec;
    } else {
      const err = await res.json();
      return { error: err.error };
    }
  } catch (e) {
    console.warn('API attendance failed, using local');
  }
  const rec = { id: DB.nextId.attendance++, ...data, createdAt: new Date().toISOString().split('T')[0] };
  DB.attendance.push(rec);
  saveDB();
  return rec;
}

async function apiUpdateApptFull(id, updateObj) {
  // id can be numeric appointment id OR MongoDB _id string
  try {
    const res = await fetch(`${API_BASE_URL}/appointments/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateObj)
    });
    if (res.ok) {
      const updated = await res.json();
      // Update in local DB by _id if matching, or by matching id + date + time
      const idx = DB.appointments.findIndex(a => (a._id && a._id === updated._id) || (a.id === updated.id && a.date === updated.date && a.time === updated.time));
      if (idx !== -1) DB.appointments[idx] = updated;
      else {
        const idIdx = DB.appointments.findIndex(a => a.id === updated.id);
        if (idIdx !== -1) DB.appointments[idIdx] = updated;
        else DB.appointments.push(updated);
      }
      saveDB();
      return updated;
    } else {
      const err = await res.json();
      return { error: err.error || 'Update failed' };
    }
  } catch (e) {
    console.warn('apiUpdateApptFull failed, updating locally', e);
    // Local fallback: find by _id or numeric id
    const a = DB.appointments.find(x => (x._id && x._id === id) || x.id === Number(id));
    if (a) { Object.assign(a, updateObj); saveDB(); }
    return a || { error: 'Appointment not found locally' };
  }
}

async function apiUpdateApptStatus(id, status) {
  return apiUpdateApptFull(id, { status });
}

async function apiLoadRecentAppointments(days = 90) {
  try {
    const res = await fetch(`${API_BASE_URL}/appointments/recent?days=${days}`);
    if (res.ok) {
      const data = await res.json();
      // Merge fetched appointments into DB without duplicating
      const fetchedIds = new Set(data.map(a => a._id || String(a.id)));
      DB.appointments = [
        ...DB.appointments.filter(a => !fetchedIds.has(a._id || String(a.id))),
        ...data
      ];
      fixDuplicateAppointmentIds();
      syncNextAppointmentId();
      saveDB();
      return data;
    }
  } catch (e) {
    console.warn('apiLoadRecentAppointments failed, using local cache', e);
  }
  return DB.appointments;
}

async function apiCreateWalkinAppointment(apptData) {
  try {
    const res = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(apptData)
    });
    if (res.ok) {
      const resp = await res.json();
      const serverAppt = resp.appointment || resp;
      // Replace the locally-pushed copy with the server copy (which has _id)
      const localIdx = DB.appointments.findIndex(a => a === apptData || (apptData._id && a._id === apptData._id) || (a.id === apptData.id && a.date === apptData.date && a.time === apptData.time));
      if (localIdx !== -1) DB.appointments[localIdx] = serverAppt;
      else DB.appointments.push(serverAppt);
      fixDuplicateAppointmentIds();
      syncNextAppointmentId();
      saveDB();
      return serverAppt;
    } else {
      const err = await res.json();
      return { error: err.error || 'Failed to save walk-in appointment' };
    }
  } catch (e) {
    console.warn('apiCreateWalkinAppointment failed, keeping local', e);
    return apptData; // already in DB.appointments from caller
  }
}

async function apiToggleService(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/services/${id}/toggle`, { method: 'PUT' });
    if (res.ok) {
      const updated = await res.json();
      const idx = DB.services.findIndex(s => s.id === id);
      if (idx !== -1) DB.services[idx] = updated;
      saveDB();
      return updated;
    }
  } catch (e) {
    console.warn('API toggle service failed');
  }
  const s = DB.services.find(x => x.id === id);
  if (s) { s.status = !s.status; saveDB(); }
  return s;
}

async function apiSaveService(svcData) {
  try {
    const res = await fetch(`${API_BASE_URL}/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(svcData)
    });
    if (res.ok) {
      const created = await res.json();
      DB.services.push(created);
      saveDB();
      return created;
    }
  } catch (e) {
    console.warn('API save service failed');
  }
  const svc = { id: DB.services.length + 1, ...svcData };
  DB.services.push(svc);
  saveDB();
  return svc;
}

async function apiAddStaff(staffData) {
  try {
    const res = await fetch(`${API_BASE_URL}/staff`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(staffData)
    });
    if (res.ok) {
      const created = await res.json();
      const existingIdx = DB.staff.findIndex(s => s.id === created.id);
      if (existingIdx !== -1) DB.staff[existingIdx] = created;
      else DB.staff.push(created);
      saveDB();
      return created;
    } else {
      const err = await res.json();
      return { error: err.error || 'Failed to add staff member' };
    }
  } catch (e) {
    console.warn('apiAddStaff failed, adding locally', e);
    const newId = Math.max(1, ...(DB.staff.map(s => s.id || 0))) + 1;
    const staff = { id: newId, ...staffData, status: true, rating: 5, reviews: 0 };
    DB.staff.push(staff);
    saveDB();
    return staff;
  }
}

async function apiToggleStaff(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/staff/${id}/toggle`, { method: 'PUT' });
    if (res.ok) {
      const updated = await res.json();
      const idx = DB.staff.findIndex(s => s.id === id);
      if (idx !== -1) DB.staff[idx] = updated;
      saveDB();
      return updated;
    }
  } catch (e) {
    console.warn('API toggle staff failed');
  }
  const s = DB.staff.find(x => x.id === id);
  if (s) { s.status = !s.status; saveDB(); }
  return s;
}

async function apiAddStaffAccount(accData) {
  try {
    const res = await fetch(`${API_BASE_URL}/users/staff-account`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(accData)
    });
    if (res.ok) {
      const created = await res.json();
      DB.users.push(created);
      saveDB();
      return created;
    } else {
      const err = await res.json();
      return { error: err.error };
    }
  } catch (e) {
    console.warn('API add staff account failed');
  }
  if (DB.users.find(u => u.email === accData.email)) return { error: 'Login ID already exists' };
  const user = { id: DB.nextId.user++, ...accData, role: 'receptionist', profileImage: '', createdAt: new Date().toISOString().split('T')[0] };
  DB.users.push(user);
  saveDB();
  return user;
}

async function apiDeleteStaffAccount(uid) {
  try {
    await fetch(`${API_BASE_URL}/users/${uid}`, { method: 'DELETE' });
  } catch (e) {
    console.warn('API delete staff account failed');
  }
  DB.users = DB.users.filter(u => u.id !== uid);
  saveDB();
}

async function apiDeleteBill(apptId) {
  try {
    const res = await fetch(`${API_BASE_URL}/appointments/${apptId}`, { method: 'DELETE' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return { error: err.error || 'Failed to delete bill on server', status: res.status };
    }
    return await res.json();
  } catch (e) {
    console.warn('API delete appointment failed', e);
    return { error: 'Network error deleting bill' };
  }
}

async function apiToggleUserDisabled(uid) {
  try {
    await fetch(`${API_BASE_URL}/users/${uid}/toggle-disabled`, { method: 'PATCH' });
  } catch (e) {
    console.warn('API toggle disabled failed');
  }
}

async function apiSaveAnnualMember(memData) {
  try {
    const res = await fetch(`${API_BASE_URL}/annual-members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memData)
    });
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn('API save annual member failed');
  }
}

async function apiUpdateAnnualMemberSessions(phone, delta) {
  try {
    await fetch(`${API_BASE_URL}/annual-members/${encodeURIComponent(phone)}/sessions`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delta })
    });
  } catch (e) {
    console.warn('API update annual member sessions failed');
  }
}

async function apiDeleteAnnualMember(phone) {
  try {
    await fetch(`${API_BASE_URL}/annual-members/${encodeURIComponent(phone)}`, { method: 'DELETE' });
  } catch (e) {
    console.warn('API delete annual member failed');
  }
}
