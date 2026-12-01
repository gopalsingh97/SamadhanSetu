const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const User = require('./models/User');
const Report = require('./models/Report');
const requireAuth = require('./middleware/auth');
const app = express();
const PORT = process.env.PORT || 5000;


const allowedOrigins = [
  'http://localhost:5173',
  'https://samadhan-setu-virid.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    const isVercelPreview =
      /^https:\/\/samadhan-setu-[a-z0-9-]+\.vercel\.app$/.test(origin || '');

    if (!origin || allowedOrigins.includes(origin) || isVercelPreview) {
      return callback(null, true);
    }

    console.log('Blocked CORS Origin:', origin);
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(express.json({ limit: '1mb' }));

app.get('/', (req, res) => res.json({ success: true, message: 'SamadhanSetu API is running.' }));
app.get('/api/health', (req, res) => res.json({ success: true, status: 'healthy', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ success: false, message: 'Password must contain at least 8 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: hashedPassword });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.status(201).json({ success: true, message: 'Account created successfully.', token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: 'Email is already registered.' });
    return res.status(500).json({ success: false, message: 'Unable to create account.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required.' });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: 'Incorrect email or password.' });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({ success: true, message: 'Login successful.', token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { return res.status(500).json({ success: false, message: 'Unable to log in.' }); }
});

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ success: true, user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } }));

app.post('/api/reports', requireAuth, async (req, res) => {
  try {
    const { title, category, description, location } = req.body;
    if (![title, category, description, location].every(value => typeof value === 'string' && value.trim())) return res.status(400).json({ success: false, message: 'Please provide all required fields.' });
    const report = await Report.create({ title: title.trim(), category: category.trim(), description: description.trim(), location: location.trim(), user: req.user._id });
    return res.status(201).json({ success: true, message: 'Report submitted successfully.', report });
  } catch (error) { return res.status(500).json({ success: false, message: 'Unable to submit report.' }); }
});

app.get('/api/reports', requireAuth, async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    return res.json({ success: true, count: reports.length, reports });
  } catch (error) { return res.status(500).json({ success: false, message: 'Unable to fetch reports.' }); }
});

app.get('/api/reports/:id', requireAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid report ID.' });
    const report = await Report.findOne({ _id: req.params.id, user: req.user._id }).lean();
    if (!report) return res.status(404).json({ success: false, message: 'Report not found.' });
    return res.json({ success: true, report });
  } catch (error) { return res.status(500).json({ success: false, message: 'Unable to fetch report.' }); }
});

async function startServer() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing from Backend/.env');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be set to a random string of at least 32 characters.');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected successfully.');
  app.listen(PORT, () => console.log(`SamadhanSetu API running at http://localhost:${PORT}`));
}
startServer().catch(error => { console.error('Server startup failed:', error.message); process.exit(1); });
