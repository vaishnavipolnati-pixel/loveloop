# LoveLoop Backend - MongoDB Integration Guide

## Overview
The LoveLoop backend is a Node.js/Express server that connects to MongoDB for data persistence. All user data (relationships, memories, messages, etc.) is now stored in MongoDB instead of localStorage.

## Architecture

### Database: MongoDB
- **Database Name**: loveloop
- **Connection**: MongoDB Atlas or Local MongoDB instance
- **Collections**: Users, Memories, StickyNotes, LoveLetters, Trips, CheckIns, Goals, Wellbeing

### Backend Stack
- **Runtime**: Node.js (v14+)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Edit `.env` file with your MongoDB connection:

```env
MONGODB_URI=mongodb://localhost:27017/loveloop
# Or for MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/loveloop

JWT_SECRET=your_secure_jwt_secret_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 3. Start MongoDB
**Local Installation:**
```bash
mongod
```

**MongoDB Atlas (Cloud):**
Just ensure your connection string is in `.env`

### 4. Start the Backend Server
**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get user profile
- `POST /connect` - Connect with partner/groupmates

### Memories (`/api/memories`)
- `GET /` - Get all memories
- `POST /` - Create memory
- `PUT /:id` - Update memory
- `DELETE /:id` - Delete memory

### Sticky Notes (`/api/sticky-notes`)
- `GET /` - Get all notes
- `POST /` - Create note
- `PUT /:id` - Update note
- `DELETE /:id` - Delete note

### Love Letters (`/api/letters`)
- `GET /` - Get all letters
- `POST /` - Create letter
- `PUT /:id` - Update letter
- `PATCH /:id/send` - Mark as sent
- `DELETE /:id` - Delete letter

### Trips (`/api/trips`)
- `GET /` - Get all trips
- `POST /` - Create trip
- `PUT /:id` - Update trip
- `DELETE /:id` - Delete trip

### Check-Ins (`/api/check-ins`)
- `GET /` - Get all check-ins
- `POST /` - Create check-in
- `GET /date/:date` - Get check-in for date

### Goals (`/api/goals`)
- `GET /` - Get all goals
- `POST /` - Create goal
- `PUT /:id` - Update goal
- `PATCH /:id/complete` - Mark as completed
- `DELETE /:id` - Delete goal

### Wellbeing (`/api/wellbeing`)
- `GET /` - Get all records
- `GET /range/:startDate/:endDate` - Get date range
- `POST /` - Create record
- `PUT /:id` - Update record
- `DELETE /:id` - Delete record

## Database Models

### User Schema
```javascript
{
  email: String (unique),
  password: String (hashed),
  relationshipType: String,
  connectedUsers: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Memory Schema
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  emotion: String,
  imageData: String (Base64),
  date: Date,
  createdAt: Date
}
```

### StickyNote Schema
```javascript
{
  userId: ObjectId,
  content: String,
  mood: String,
  color: String,
  createdAt: Date
}
```

### LoveLetter Schema
```javascript
{
  userId: ObjectId,
  occasion: String,
  title: String,
  content: String,
  scheduledDate: Date,
  sent: Boolean,
  sentDate: Date,
  createdAt: Date
}
```

### Trip Schema
```javascript
{
  userId: ObjectId,
  destination: String,
  duration: Number,
  startDate: Date,
  endDate: Date,
  activities: [Object],
  createdAt: Date
}
```

### CheckIn Schema
```javascript
{
  userId: ObjectId,
  mood: String,
  emotionalState: Object,
  thoughts: String,
  gratitude: String,
  createdAt: Date
}
```

### Goal Schema
```javascript
{
  userId: ObjectId,
  title: String,
  category: String,
  deadline: Date,
  completed: Boolean,
  createdAt: Date
}
```

### Wellbeing Schema
```javascript
{
  userId: ObjectId,
  emotional: Number,
  connection: Number,
  joy: Number,
  balance: Number,
  overallScore: Number,
  date: Date
}
```

## Frontend Integration

Frontend files (HTML/CSS/JS) should now make API calls to the backend:

### Example API Call
```javascript
// Register
const response = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password, relationshipType})
});
const data = await response.json();
localStorage.setItem('token', data.token);

// Get memories
const headers = {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
};
const response = await fetch('http://localhost:5000/api/memories', {headers});
const memories = await response.json();
```

## Security Considerations

1. **Environment Variables**: Never commit `.env` to git
2. **JWT Secret**: Use a strong, random secret in production
3. **CORS**: Configure allowed origins properly
4. **SSL/TLS**: Use HTTPS in production
5. **Rate Limiting**: Consider adding rate limiting middleware
6. **Input Validation**: Validate all user inputs

## Deployment (Optional)

### To Heroku:
```bash
heroku create loveloop-backend
git push heroku main
heroku config:set MONGODB_URI=your_mongo_uri
heroku open
```

### To AWS/Azure/DigitalOcean:
Deploy the Node.js application with your MongoDB Atlas connection string.

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify network access (if using MongoDB Atlas)

**CORS Error:**
- Update `CORS_ORIGIN` in `.env`
- Ensure frontend URL matches

**JWT Error:**
- Clear browser localStorage with old tokens
- Verify JWT_SECRET is consistent

## Next Steps

1. Install dependencies: `npm install`
2. Set up MongoDB connection
3. Configure `.env` file
4. Start backend server: `npm run dev`
5. Update frontend to use API calls instead of localStorage
6. Test all endpoints

## Support
For issues or questions, check the API endpoint documentation above.
