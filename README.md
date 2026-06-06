# GlobalTournaments Telegram Bot

Turli oyinlar uchun turnirlar jamlanmasini boshqaradigan Telegram Web App bot.

## 🎮 Xususiyatlari

### Header (Bosh qismi)
- **Foydalanuvchi Rasmi**: Telegram profiledan olingan rasm
- **Nikname**: Foydalanuvchining first name
- **Username**: Telegram usernamedan olingan
- **Notification Button**: Turnir start bildirishlari uchun

### Main Content (Asosiy Mazmon)
#### 1-Bo'lak: Carousel (Turli Rasmlar)
- 5 talik rasmlar har 3 sekundada aylanadi
- Admin va Turnir Agentligi (A, B toifalar) rasmlarni joylashtiradiladi
- Rasmga bosishda turnir tafsilotlariga o'tadi

#### 2-Bo'lak: Tournament Listings (Turnir E'lonlari)
- Top 10 ta turnir ko'rsatiladi
- Har bir turnirda:
  - Turnir agentligining rasmi
  - Turnir nomi
  - Ishtirokchilar soni (hozirgi/jami)
  - Minimal balans
  - Yutuq fondi (o'ng tomonda)
- Scrollable ro'yxat

### Navigation Menu (Pastgi Menu)
#### Oddiy Foydalanuvchi uchun:
- 🏠 Bosh sahifa (Home)
- 🏆 Turnirlar (Tournaments)
- ⭐ Reting (Rating)
- 👤 Profil (Profile)

#### Turnir Agentligi uchun:
- 🏠 Bosh sahifa
- 🏆 Turnirlar
- ⭐ Reting
- 🎯 Turnir Agentligi
- 👤 Profil

#### Admin uchun:
- 🏠 Bosh sahifa
- 🏆 Turnirlar
- ⭐ Reting
- ⚙️ Admin Paneli
- 👤 Profil

## 🛠️ Texnologiyalar

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Telegram Bot API** - Bot integration
- **MongoDB** - Database (optional)
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling
- **Vanilla JavaScript** - Logic
- **Telegram Web App API** - Integration with Telegram

## 📁 Proyekta Struktura

```
GlobalTournaments/
├── backend/
│   ├── server.js              # Express server va bot logic
│   ├── package.json           # Dependencies
│   ├── .env                   # Environment variables
│   └── .gitignore
├── frontend/
│   ├── index.html             # Main HTML
│   ├── styles.css             # Styling
│   ├── app.js                 # JavaScript logic
│   └── assets/                # Images va resources
└── README.md
```

## 🚀 O'rnatish va Ishga Tushirish

### 1. Backend O'rnatish

```bash
cd backend
npm install
```

### 2. .env Faylini Sozlash

```
TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN_HERE
PORT=5000
NODE_ENV=development
```

### 3. Backend Ishga Tushirish

```bash
npm start
# yoki development mode uchun
npm run dev
```

### 4. Frontend Ishga Tushirish

Frontend `index.html` ni browser da oching yoki simple HTTP server dan foydalaning:

```bash
# Python bilan
python -m http.server 3000 --directory frontend

# Node.js bilan
npx http-server frontend -p 3000
```

## 📱 Telegram Bot Sozlash

1. **BotFather** orqali bot yarating
2. Bot tokenini `.env` faylida joylang
3. Web App URL ni o'rnatish:
   ```
   /setmenubutton
   ```

## 🔐 Xavfsizlik Xususiyatlari

- Telegram Web App API orqali foydalanuvchi tekshiruvi
- Token-based authentication
- CORS protection
- User role-based access (user, agency, admin)

## 📊 API Endpoints

### User
- `GET /api/user/:userId` - Foydalanuvchi ma'lumotlarini olish
- `GET /api/user/:userId/tournaments` - Foydalanuvchining turnirlarini olish

### Tournaments
- `GET /api/tournaments` - Barcha turnirlarni olish
- `GET /api/tournaments/top/latest` - Top 10 turnirni olish
- `POST /api/tournaments` - Yangi turnir yaratish (Agency only)

### Carousel
- `GET /api/carousel` - Carousel rasmlarini olish

### Rating
- `GET /api/ratings` - Reting roʻyxatini olish

### Health
- `GET /api/health` - Server health check

## 👥 User Rollar

1. **User** - Oddiy foydalanuvchi
   - Turnirlarni ko'rishi mumkin
   - Turnirga qatnasha oladi
   - Ratingni ko'rishi mumkin
   - Profil tahrir qilishi mumkin

2. **Tournament Agency** (A, B, C toifalar)
   - Turnirlar yaratishi mumkin
   - O'z turnirlarini tahrir qilishi mumkin
   - Turnir e'lonlarini boshqarishi mumkin

3. **Admin**
   - Barcha turnir e'lonlarini o'chirishi yoki yoqishi mumkin
   - Platform monitoringi

## 📝 Litsenziya

MIT

## 📧 Kontakt

Loyihaning bosh o'yini: GlobalTournaments Bot

---

**Quyosh shami! 🌞**
