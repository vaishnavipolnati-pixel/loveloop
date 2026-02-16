# MongoDB Backend Setup - Quick Start

## Complete Setup Instructions

### Step 1: Install MongoDB

**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Run the installer
- MongoDB will run as a service

**Mac (with Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Cloud Option (Recommended for Production):**
- Create MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string and add to `.env`

---

### Step 2: Start the Backend

```bash
cd backend
npm install
npm run dev
```

You should see:
```
LoveLoop Backend Server running on port 5000
MongoDB connected successfully
```

---

### Step 3: Test the Backend

Open `http://localhost:5000/api/health` in browser. You should see:
```json
{"status":"LoveLoop Backend is running"}
```

---

### Step 4: Update Frontend Files

The frontend now needs to use the API instead of localStorage. Each page needs to be updated to:

1. Send login/register requests to `/api/auth/`
2. Store JWT token in localStorage
3. Include `Authorization: Bearer {token}` header in all API calls

**Example Update for login.html:**

```javascript
// Instead of localStorage directly, use:
async function loginUser(email, password) {
    const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password})
    });
    
    if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.user.id);
        window.location.href = 'dashboard.html';
    }
}
```

---

### Step 5: MongoDB Database Structure

Your `loveloop` database will have these collections:

```
loveloop/
├── users (login credentials, relationship type, connections)
├── memories (photos, emotions, dates)
├── stickynotes (mood-tagged notes)
├── loveletters (scheduled letters)
├── trips (14-day plans)
├── checkins (daily emotions)
├── goals (relationship milestones)
└── wellbeings (emotion scores)
```

---

## Environment Variables (.env)

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/loveloop
# OR for MongoDB Atlas (Cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/loveloop

# Server Config
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_key_here
CORS_ORIGIN=http://localhost:3000
```

---

## API Request Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"couple@love.com","password":"1234","relationshipType":"romantic"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"couple@love.com","password":"1234"}'
```

### Get Profile
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create Memory
```bash
curl -X POST http://localhost:5000/api/memories \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Our first date","description":"Beautiful day","emotion":"happy"}'
```

---

## Folder Structure

```
loveloop/
├── frontend files (html, css, js)
└── backend/
    ├── config/
    │   └── db.js (MongoDB connection)
    ├── models/
    │   ├── User.js
    │   ├── Memory.js
    │   ├── StickyNote.js
    │   ├── LoveLetter.js
    │   ├── Trip.js
    │   ├── CheckIn.js
    │   ├── Goal.js
    │   └── Wellbeing.js
    ├── routes/
    │   ├── auth.js
    │   ├── memories.js
    │   ├── stickyNotes.js
    │   ├── letters.js
    │   ├── trips.js
    │   ├── checkIns.js
    │   ├── goals.js
    │   └── wellbeing.js
    ├── .env
    ├── .gitignore
    ├── package.json
    ├── server.js
    └── README.md
```

---

## Common Issues & Fixes

### "MongoDB connection refused"
- Start MongoDB service: `mongod` (or brew services start on Mac)
- Verify it's running before starting backend

### "Cannot find module 'mongoose'"
- Run: `npm install` in backend folder

### "JWT token is invalid"
- Clear localStorage and login again
- Verify JWT_SECRET in .env matches on backend

### "CORS error from frontend"
- Ensure CORS_ORIGIN in .env matches your frontend URL
- Default is `http://localhost:3000`

---

## Next Steps

✅ Backend API is ready!

Now update these files to use the API:
- [ ] login.html - Update login function
- [ ] signup.html - Update signup function
- [ ] dashboard.html - Load user data from API
- [ ] memories.html - Fetch memories from API
- [ ] sticky.html - Load notes from API
- [ ] letter.html - Load letters from API
- [ ] trip.html - Load trips from API
- [ ] checkIn.html - Save check-ins to API
- [ ] goals.html - Load goals from API
- [ ] wellbeing.html - Load wellbeing data from API

Each page needs an API service layer to replace localStorage!

---

## Database Query Examples (MongoDB CLI)

```bash
# Connect to MongoDB
mongosh

# Select database
use loveloop

# View all users
db.users.find()

# View all memories
db.memories.find()

# Count total records
db.memories.countDocuments()

# Delete old records
db.memories.deleteMany({createdAt: {$lt: new Date('2024-01-01')}})
```

---

## Production Checklist

- [ ] Use MongoDB Atlas (cloud) instead of local
- [ ] Change JWT_SECRET to strong random value
- [ ] Set NODE_ENV=production
- [ ] Add rate limiting
- [ ] Enable HTTPS
- [ ] Update CORS_ORIGIN to your production domain
- [ ] Add input validation & sanitization
- [ ] Set up backups
- [ ] Monitor API performance
- [ ] Add logging

---

**Your LoveLoop backend is now ready to persist all relationship data in MongoDB!** 💝
