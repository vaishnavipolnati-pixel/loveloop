# LoveLoop 💕 - Relationship App with MongoDB Backend

**Status:** Frontend UI Complete ✅ | Backend API Complete ✅ | Frontend Integration Pending ⏳

---

## 📋 Project Overview

LoveLoop is a modern relationship app that helps couples and friends strengthen their bonds through:

- 📸 **Memories** - Store beautiful moments with images and emotion tags
- 📝 **Sticky Notes** - Quick mood-tagged notes on different feelings
- 💌 **Love Letters** - Schedule special occasion letters
- 🗺️ **Trip Planning** - Plan extended trips (up to 14 days)
- 💬 **Daily Check-ins** - Track emotional states on 4 metrics
- 🎯 **Goals** - Set and track relationship milestones
- 😊 **Wellbeing** - Monitor overall emotional health with scoring

---

## 🚀 Quick Start

### Step 1: Install MongoDB

**Windows:**
Download and install from: https://www.mongodb.com/try/download/community

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get update && sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Or Use Cloud (Recommended):**
Create free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment

Edit `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/loveloop
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Step 4: Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 LoveLoop Backend running on port 5000
```

### Step 5: Start Frontend

Open any HTML file in a browser (or use a local server):
```bash
# Using Python (if installed)
python -m http.server 3000

# Or use VS Code Live Server extension
```

---

## 📁 Project Structure

```
loveloop/
├── Frontend Files (HTML/CSS/JS)
│   ├── index.html (Landing page)
│   ├── login.html (User authentication)
│   ├── signup.html (Account creation)
│   ├── dashboard.html (Main hub)
│   ├── memories.html (Photo storage)
│   ├── sticky.html (Quick notes)
│   ├── letter.html (Love letters)
│   ├── trip.html (Trip planning)
│   ├── checkIn.html (Daily emotions)
│   ├── goals.html (Milestones)
│   ├── wellbeing.html (Health tracking)
│   ├── style.css (Styling)
│   ├── api-service.js (API helper) ✨ NEW
│   └── [other feature pages]
│
├── backend/
│   ├── config/
│   │   └── db.js (MongoDB connection)
│   ├── models/ (8 Database schemas)
│   │   ├── User.js
│   │   ├── Memory.js
│   │   ├── StickyNote.js
│   │   ├── LoveLetter.js
│   │   ├── Trip.js
│   │   ├── CheckIn.js
│   │   ├── Goal.js
│   │   └── Wellbeing.js
│   ├── routes/ (7 API route files)
│   │   ├── auth.js
│   │   ├── memories.js
│   │   ├── stickyNotes.js
│   │   ├── letters.js
│   │   ├── trips.js
│   │   ├── checkIns.js
│   │   ├── goals.js
│   │   └── wellbeing.js
│   ├── .env (Configuration)
│   ├── .gitignore
│   ├── package.json
│   ├── server.js (Main server)
│   └── README.md (Backend docs)
│
├── MONGODB_SETUP.md (Setup guide) ✨ NEW
├── FRONTEND_INTEGRATION_EXAMPLE.html (Code examples) ✨ NEW
├── START_BACKEND.bat (Windows quick start) ✨ NEW
└── README.md (This file)
```

---

## 🔌 API Integration

### Current Status
✅ Backend API is **100% complete** with 30+ endpoints
⏳ Frontend still uses **localStorage** (needs conversion to API)

### How to Integrate Frontend

#### 1. Add API Service to Your HTML
```html
<script src="api-service.js"></script>
```

#### 2. Check User is Logged In
```javascript
if (!apiService.isAuthenticated()) {
    window.location.href = 'login.html';
}
```

#### 3. Make API Calls
```javascript
// Login
await apiService.auth.login(email, password);

// Get memories
const memories = await apiService.memories.getAll();

// Create sticky note
await apiService.stickyNotes.create({content: 'Hello', mood: 'happy'});

// Update memory
await apiService.memories.update(id, {emotion: 'love'});

// Delete note
await apiService.stickyNotes.delete(id);
```

---

## 📚 Available API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login (returns JWT token)
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/connect` - Connect with partner for shared account

### Memories
- `GET /api/memories` - Get all memories
- `POST /api/memories` - Create memory with image
- `PUT /api/memories/:id` - Update memory
- `DELETE /api/memories/:id` - Delete memory

### Sticky Notes
- `GET /api/sticky-notes` - Get all notes
- `POST /api/sticky-notes` - Create note (mood: angry/sad/funny/happy/love/sweet)
- `PUT /api/sticky-notes/:id` - Update note
- `DELETE /api/sticky-notes/:id` - Delete note

### Love Letters
- `GET /api/letters` - Get all letters
- `POST /api/letters` - Create letter
- `PUT /api/letters/:id` - Update letter
- `PATCH /api/letters/:id/send` - Mark as sent
- `DELETE /api/letters/:id` - Delete letter

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create trip (duration: 3/5/7/10/14 days)
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Check-Ins
- `GET /api/check-ins` - Get all check-ins
- `POST /api/check-ins` - Create check-in
- `GET /api/check-ins/date/:date` - Get check-in for specific date

### Goals
- `GET /api/goals` - Get all goals
- `POST /api/goals` - Create goal
- `PUT /api/goals/:id` - Update goal
- `PATCH /api/goals/:id/complete` - Mark as completed
- `DELETE /api/goals/:id` - Delete goal

### Wellbeing
- `GET /api/wellbeing` - Get all records
- `GET /api/wellbeing/range/:startDate/:endDate` - Get range (YYYY-MM-DD)
- `POST /api/wellbeing` - Create record
- `PUT /api/wellbeing/:id` - Update record
- `DELETE /api/wellbeing/:id` - Delete record

---

## 🔐 Authentication

All API requests (except login/register) require JWT token in header:

```javascript
const headers = {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
};
```

The `api-service.js` handles this automatically! ✨

---

## 📝 Frontend Integration Checklist

Follow the examples in `FRONTEND_INTEGRATION_EXAMPLE.html` to update:

- [ ] **login.html** - Use `apiService.auth.login()`
- [ ] **signup.html** - Use `apiService.auth.register()`
- [ ] **dashboard.html** - Load profile, memories, notes from API
- [ ] **memories.html** - Create/view/delete memories
- [ ] **sticky.html** - Create/view/delete notes
- [ ] **letter.html** - Create/view/send love letters
- [ ] **trip.html** - Create/view/plan trips
- [ ] **checkIn.html** - Create/view daily check-ins
- [ ] **goals.html** - Create/view/complete goals
- [ ] **wellbeing.html** - Create/view wellbeing history
- [ ] **All pages** - Remove localStorage, add logout button

---

## 🛠️ Troubleshooting

### "MongoDB connection refused"
```bash
# Windows: Start MongoDB service or run:
mongod

# Mac: start the service
brew services start mongodb-community
```

### "Cannot find module 'mongoose'"
```bash
cd backend
npm install
```

### "CORS error in browser console"
1. Ensure backend is running on port 5000
2. Check CORS_ORIGIN in .env matches frontend URL
3. Default: http://localhost:3000

### "JWT token is invalid"
- Clear browser localStorage
- Login again to get new token
- Check JWT_SECRET in .env file

### Backend works but frontend still shows old localStorage data
- Replace localStorage calls with apiService calls
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for API errors

---

## 🌐 Database Models

### User
```javascript
{
  email: String (unique),
  password: String (hashed),
  relationshipType: String,
  connectedUsers: [ObjectId],
  createdAt: Date
}
```

### Memory
```javascript
{
  userId: ObjectId,
  relatedUserIds: [ObjectId],
  title: String,
  description: String,
  emotion: String,
  imageData: String (Base64),
  date: Date
}
```

### StickyNote
```javascript
{
  userId: ObjectId,
  content: String,
  mood: String, // angry/sad/funny/happy/love/sweet
  color: String,
  createdAt: Date
}
```

### LoveLetter
```javascript
{
  userId: ObjectId,
  recipientId: ObjectId,
  title: String,
  content: String,
  occasion: String,
  scheduledDate: Date,
  sent: Boolean,
  sentDate: Date
}
```

### Trip
```javascript
{
  userId: ObjectId,
  destination: String,
  duration: Number, // 3/5/7/10/14
  startDate: Date,
  endDate: Date,
  budget: Number,
  activities: [{day, title, description, time}],
  notes: String
}
```

### CheckIn
```javascript
{
  userId: ObjectId,
  relatedUserId: ObjectId,
  emotionalState: {
    love: Number (0-100),
    joy: Number (0-100),
    trust: Number (0-100),
    growth: Number (0-100)
  },
  thoughts: String,
  gratitude: String,
  mood: String,
  createdAt: Date
}
```

### Goal
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  category: String, // relationship/personal/couple/family
  deadline: Date,
  completed: Boolean,
  milestone: Boolean,
  completedDate: Date
}
```

### Wellbeing
```javascript
{
  userId: ObjectId,
  emotional: Number (0-100),
  connection: Number (0-100),
  joy: Number (0-100),
  balance: Number (0-100),
  overallScore: Number (auto-calculated),
  notes: String,
  date: Date
}
```

---

## 💡 Quick Examples

### Save a Memory with Image
```javascript
// Convert image to Base64 first
const file = document.getElementById('imageInput').files[0];
const reader = new FileReader();
reader.readAsDataURL(file);
reader.onload = async () => {
    await apiService.memories.create({
        title: 'Beautiful Sunset',
        description: 'Our favorite spot',
        emotion: 'love',
        imageData: reader.result,
        date: new Date()
    });
};
```

### Create a 14-Day Trip
```javascript
await apiService.trips.create({
    destination: 'Paris & London',
    duration: 14,
    startDate: new Date('2024-06-01'),
    budget: 5000,
    activities: [
        { day: 1, title: 'Arrive in Paris', time: '10:00 AM' },
        { day: 7, title: 'Travel to London', time: '08:00 AM' },
        { day: 14, title: 'Return home', time: '05:00 PM' }
    ]
});
```

### Track Daily Emotions
```javascript
await apiService.checkIns.create({
    emotionalState: {
        love: 85,
        joy: 90,
        trust: 88,
        growth: 75
    },
    thoughts: 'Great day together!',
    gratitude: 'Grateful for our time'
});
```

### Schedule Love Letter
```javascript
await apiService.letters.create({
    title: 'Happy Anniversary',
    content: 'My dearest...',
    occasion: 'anniversary',
    scheduledDate: new Date('2024-12-25'),
    recipientId: partnerId
});
```

---

## 📊 Wellbeing Scoring

Scores are automatically calculated:
- **overallScore** = Average of (emotional + connection + joy + balance) / 4
- Range: 0-100
- Track changes over time with `/api/wellbeing/range/startDate/endDate`

---

## 🎨 Sticky Note Mood Colors

| Mood | Color |
|------|-------|
| Angry | Red |
| Sad | Blue |
| Funny | Yellow |
| Happy | Green |
| Love | Pink |
| Sweet | Purple |

---

## 📱 Responsive Features

The entire app works on:
- ✅ Desktop browsers
- ✅ Tablets
- ✅ Mobile phones

---

## 🚢 Deployment

### Backend Deployment (Heroku/AWS/Azure/DigitalOcean)

1. Create account on hosting platform
2. Deploy app: `git push heroku main`
3. Set environment variables on platform
4. Use MongoDB Atlas for cloud database
5. Update frontend CORS_ORIGIN to production URL

### Frontend Deployment (Netlify/Vercel)

1. Push code to GitHub
2. Connect to Netlify/Vercel
3. Update api-service.js with production API URL
4. Deploy automatically on push

---

## 🤝 Contributing

All features are now complete! 

Next phase would involve:
- [ ] Advanced analytics dashboard
- [ ] Video messages
- [ ] Voice notes
- [ ] Mobile app version
- [ ] Real-time notifications
- [ ] Social sharing features

---

## 📞 Support

For issues with:
- **MongoDB setup**: Check MONGODB_SETUP.md
- **API endpoints**: See backend/README.md
- **Frontend integration**: See FRONTEND_INTEGRATION_EXAMPLE.html
- **Code examples**: Check this README

---

## ✨ Current Status

| Component | Status | Notes |
|-----------|--------|-------|
| Frontend UI | ✅ Complete | Modern, responsive design |
| Backend API | ✅ Complete | 30+ endpoints, JWT auth |
| Database | ✅ Modeled | 8 schemas ready |
| Authentication | ✅ Ready | JWT + bcryptjs |
| Frontend Integration | ⏳ Pending | Use api-service.js helper |
| Deployment | ⏳ Ready | Just need cloud setup |

---

## 💕 Thank You for Using LoveLoop!

Making relationships stronger, one feature at a time. 

**Built with ❤️ for couples, friends, families, and everyone who values connection.**

---

*Last Updated: 2024*
*Backend: Node.js + Express + MongoDB*
*Frontend: HTML5 + CSS3 + Vanilla JavaScript*
