# LoveLoop Development Quick Reference

## 🚀 Quick Commands

```bash
# Start backend
cd backend
npm run dev

# Install dependencies (first time)
npm install

# Test API endpoints
node BACKEND_TEST.js
# OR in browser console:
runAllTests()
```

---

## 🔌 API Service Usage Cheatsheet

```javascript
// Import in HTML
<script src="api-service.js"></script>

// Authentication
apiService.auth.login(email, password)
apiService.auth.register(email, password, relationshipType)
apiService.auth.getProfile()
apiService.auth.logout()

// Memories
apiService.memories.getAll()
apiService.memories.create({title, description, emotion, imageData, date})
apiService.memories.update(id, data)
apiService.memories.delete(id)

// Sticky Notes
apiService.stickyNotes.getAll()
apiService.stickyNotes.create({content, mood})
apiService.stickyNotes.update(id, data)
apiService.stickyNotes.delete(id)

// Love Letters
apiService.letters.getAll()
apiService.letters.create({title, content, occasion, scheduledDate, recipientId})
apiService.letters.update(id, data)
apiService.letters.send(id)  // Mark as sent
apiService.letters.delete(id)

// Trips
apiService.trips.getAll()
apiService.trips.create({destination, duration, startDate, budget, activities})
apiService.trips.update(id, data)
apiService.trips.delete(id)

// Check-Ins
apiService.checkIns.getAll()
apiService.checkIns.create({emotionalState, thoughts, gratitude, mood})
apiService.checkIns.getByDate(date)  // YYYY-MM-DD

// Goals
apiService.goals.getAll()
apiService.goals.create({title, description, category, deadline})
apiService.goals.update(id, data)
apiService.goals.complete(id)
apiService.goals.delete(id)

// Wellbeing
apiService.wellbeing.getAll()
apiService.wellbeing.create({emotional, connection, joy, balance, notes})
apiService.wellbeing.getRange(startDate, endDate)  // YYYY-MM-DD
apiService.wellbeing.update(id, data)
apiService.wellbeing.delete(id)

// Health Check
apiService.healthCheck()

// Check Authentication
apiService.isAuthenticated()
apiService.getToken()
```

---

## 📋 Enum Values

### Relationship Types
- `couple`, `family`, `best-friend`, `sibling`

### Emotions (Memories)
- `happy`, `love`, `excited`, `grateful`, `romantic`, `sweet`

### Moods (Sticky Notes)
- `angry`, `sad`, `funny`, `happy`, `love`, `sweet`

### Occasions (Letters)
- `anniversary`, `birthday`, `valentine`, `just-because`, `apology`, `confession`

### Trip Durations
- `3`, `5`, `7`, `10`, `14` (days)

### Check-In Metrics (0-100)
- `love`, `joy`, `trust`, `growth`

### Goal Categories
- `relationship`, `personal`, `couple`, `family`

### Sticky Note Colors (Auto)
```
angry → #FF4444 (red)
sad → #4444FF (blue)
funny → #FFFF44 (yellow)
happy → #44FF44 (green)
love → #FF44AA (pink)
sweet → #AA44FF (purple)
```

---

## 📊 Wellbeing Scoring

```javascript
// Input 4 metrics (0-100 range)
emotional: 85
connection: 90
joy: 88
balance: 75

// overallScore auto-calculated
overallScore = (85 + 90 + 88 + 75) / 4 = 84.5
```

---

## 🔐 JWT Token

Stored in: `localStorage.getItem('token')`

Used in requests:
```javascript
headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
}
```

Expires: 7 days after login

---

## ⚙️ Environment Variables

Location: `backend/.env`

```env
MONGODB_URI=mongodb://localhost:27017/loveloop
JWT_SECRET=your_secret_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

---

## 🐛 Common Errors

| Error | Solution |
|-------|----------|
| "Cannot connect to MongoDB" | Start MongoDB: `mongod` or Atlas connection |
| "CORS error" | Check CORS_ORIGIN in .env matches frontend |
| "401 Unauthorized" | Token expired, login again |
| "Cannot find module" | Run `npm install` in backend |
| "Port 5000 already in use" | Change PORT in .env or kill process |

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `api-service.js` | Frontend API helper (add to all pages) |
| `backend/server.js` | Main backend server |
| `backend/.env` | Configuration |
| `backend/package.json` | Dependencies |
| `BACKEND_TEST.js` | Test all endpoints |

---

## 🔄 Frontend Integration Steps

1. **Add to HTML**
   ```html
   <script src="api-service.js"></script>
   ```

2. **Check Auth**
   ```javascript
   if (!apiService.isAuthenticated()) {
       window.location.href = 'login.html';
   }
   ```

3. **Replace localStorage**
   ```javascript
   // OLD
   localStorage.setItem('memories', JSON.stringify(data));
   
   // NEW
   await apiService.memories.create(data);
   ```

4. **Handle Responses**
   ```javascript
   try {
       const result = await apiService.memories.getAll();
       console.log(result);
   } catch (error) {
       alert('Error: ' + error.message);
   }
   ```

---

## 💾 Data Persistence

**Before:** localStorage (browser only, lost on clear)
**After:** MongoDB (persistent, shared across devices)

All data persists:
- ✅ Between sessions
- ✅ Across devices (if logged in)
- ✅ With backup support

---

## 🎯 Frontend Integration Checklist

Pages to update:

```
✅ login.html - User authentication
✅ signup.html - Account creation
✅ dashboard.html - Data loading
✅ memories.html - Memory management
✅ sticky.html - Note management
✅ letter.html - Letter scheduling
✅ trip.html - Trip planning
✅ checkIn.html - Emotion tracking
✅ goals.html - Goal tracking
✅ wellbeing.html - Wellbeing tracking
✅ index.html - No changes needed
✅ All pages - Remove localStorage calls
```

---

## 📈 Performance Tips

1. **Cache data locally** - Reduce API calls
2. **Pagination** - Get results in batches
3. **Lazy load images** - Don't load all at once
4. **Debounce searches** - Wait for user to stop typing
5. **Batch updates** - Combine multiple changes

---

## 🔒 Security Checklist

- ✅ Passwords hashed with bcryptjs
- ✅ JWT tokens with expiration
- ✅ CORS configured
- ✅ Authorization checks on routes
- ⚠️ Use HTTPS in production
- ⚠️ Change JWT_SECRET in production
- ⚠️ Don't commit .env file
- ⚠️ Add rate limiting in production

---

## 🚢 Deployment Links

**Backend:**
- Heroku: `git push heroku main`
- Railway: Railway.app
- Render: Render.com
- Fly.io: Fly.io

**Frontend:**
- Netlify: Connect GitHub repo
- Vercel: Connect GitHub repo
- GitHub Pages: Static hosting

**Database:**
- MongoDB Atlas: mongodb.com/cloud/atlas
- AWS RDS: aws.amazon.com/rds
- Azure Cosmos: azure.microsoft.com

---

## 📞 Help Resources

**Setup Issues**
- See: `MONGODB_SETUP.md`

**Integration Examples**
- See: `FRONTEND_INTEGRATION_EXAMPLE.html`

**Backend Documentation**
- See: `backend/README.md`

**Full Documentation**
- See: `README.md`

---

## 🎮 Testing

Run test suite:
```bash
# In Node.js
node BACKEND_TEST.js

# In Browser Console
runAllTests()
```

Test individual endpoints:
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}'

# Get memories
curl -X GET http://localhost:5000/api/memories \
  -H "Authorization: Bearer TOKEN_HERE"
```

---

## 💡 Pro Tips

1. **Use Postman** - Visual API testing tool
2. **Check console** - Browser DevTools shows API errors
3. **Monitor Network** - See actual API calls
4. **Test token expiry** - Login expires after 7 days
5. **Clear cache** - Ctrl+Shift+Delete in browser
6. **Use DevTools** - Inspect localStorage for tokens

---

## 🌟 Features at a Glance

| Feature | Status | Users | API |
|---------|--------|-------|-----|
| Memories | ✅ | Multi | POST, GET, PUT, DELETE |
| Sticky Notes | ✅ | Multi | POST, GET, PUT, DELETE |
| Love Letters | ✅ | Scheduled | POST, GET, PUT, PATCH, DELETE |
| Trips | ✅ | 14 days | POST, GET, PUT, DELETE |
| Check-Ins | ✅ | 4 metrics | POST, GET |
| Goals | ✅ | Milestone | POST, GET, PUT, PATCH, DELETE |
| Wellbeing | ✅ | 4 scores | POST, GET, PUT, DELETE |
| Auth | ✅ | JWT | Register, Login, Profile |

---

**Last Updated:** 2024
**Backend Status:** ✅ Production Ready
**Frontend Status:** ⏳ Integration Pending
**Database Status:** ✅ Ready to Deploy

---

💕 **Happy Coding! Keep spreading love!**
