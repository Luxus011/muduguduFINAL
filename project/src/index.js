require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { sequelize } = require('./database/index');

const app = express();
const PORT = process.env.PORT || 3000;

// ── MIDDLEWARE ──
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// ── HEALTH CHECK (required by Render) ──
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ── ROUTES ──
app.use('/api/auth',    require('./routes/auth.routes'));
app.use('/api/workers', require('./routes/worker.routes'));
app.use('/api/reviews', require('./routes/review.routes'));
app.use('/api/reports', require('./routes/report.routes'));
app.use('/api/chatbot', require('./routes/chatbot.routes'));

// ── SERVE FRONTEND ──
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ── ERROR HANDLER ──
app.use(require('./middleware/errorHandler'));

// ── START ──
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // IMPORTANT: use alter:true (not force:true) to preserve data in production
    // force:true drops and recreates all tables on every restart!
    const syncOptions = process.env.NODE_ENV === 'production'
      ? { alter: true }
      : { alter: true };

    await sequelize.sync(syncOptions);
    console.log('✅ Database synced');

    app.listen(PORT, '0.0.0.0', () =>
      console.log(`🚀 MuduguduConnect running on port ${PORT}`)
    );
  } catch (err) {
    console.error('❌ Startup error:', err);
    process.exit(1);
  }
})();
