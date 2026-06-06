const express = require('express');
const cors = require('cors');
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Telegram Bot Token (from .env)
const TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE';
const bot = new TelegramBot(TOKEN, { polling: true });

// Database Models (placeholder)
const users = new Map();
const tournaments = new Map();
const agencies = new Map();
const adminUsers = new Map();

// ==================== TELEGRAM BOT HANDLERS ====================

// /start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name || 'User';
  const username = msg.from.username || 'no_username';
  
  // Store user info
  users.set(chatId, {
    id: chatId,
    firstName: firstName,
    username: username,
    role: 'user', // user, agency, admin
    photoUrl: null,
    balance: 0
  });

  const opts = {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🎮 Open Web App', web_app: { url: `http://localhost:3000?user_id=${chatId}` } }]
      ]
    }
  };
  
  bot.sendMessage(chatId, `Assalom, ${firstName}! 👋\n\nGlobalTournaments botiga xush kelibsiz!\n\nWeb app ni oching va turli turnirlarni ko'ring.`, opts);
});

// ==================== API ROUTES ====================

// Get user info
app.get('/api/user/:userId', (req, res) => {
  const { userId } = req.params;
  const user = users.get(parseInt(userId));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// Get all tournaments
app.get('/api/tournaments', (req, res) => {
  const tournamentList = Array.from(tournaments.values());
  res.json(tournamentList);
});

// Get top 10 tournaments
app.get('/api/tournaments/top/latest', (req, res) => {
  const tournamentList = Array.from(tournaments.values())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10);
  res.json(tournamentList);
});

// Get carousel images
app.get('/api/carousel', (req, res) => {
  const carouselImages = Array.from(tournaments.values())
    .filter(t => t.image && t.agencyLevel === 'A' || t.agencyLevel === 'B')
    .slice(0, 5)
    .map(t => ({
      id: t.id,
      image: t.image,
      tournamentId: t.id
    }));
  
  res.json(carouselImages);
});

// Create tournament (agency only)
app.post('/api/tournaments', (req, res) => {
  const { agencyId, name, gameType, image, prizePool, minBalance, totalSlots } = req.body;
  
  const tournament = {
    id: Date.now(),
    agencyId,
    name,
    gameType,
    image,
    prizePool,
    minBalance,
    totalSlots,
    currentParticipants: 0,
    createdAt: new Date(),
    agencyLevel: 'A', // or 'B', 'C'
    status: 'active'
  };
  
  tournaments.set(tournament.id, tournament);
  res.json(tournament);
});

// Get user tournaments (where user participated)
app.get('/api/user/:userId/tournaments', (req, res) => {
  const { userId } = req.params;
  // Filter tournaments where user is participant
  const userTournaments = Array.from(tournaments.values())
    .filter(t => t.participants && t.participants.includes(parseInt(userId)));
  
  res.json(userTournaments);
});

// Get ratings
app.get('/api/ratings', (req, res) => {
  const ratings = Array.from(users.values())
    .sort((a, b) => b.balance - a.balance)
    .map((user, index) => ({
      rank: index + 1,
      ...user
    }));
  
  res.json(ratings);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// ==================== SERVER START ====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});

bot.on('error', (err) => {
  console.error('Telegram Bot Error:', err);
});

console.log('🤖 Telegram Bot is polling...');
