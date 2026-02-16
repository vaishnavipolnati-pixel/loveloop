/**
 * LoveLoop Frontend API Service
 * 
 * This module handles all communication with the backend API.
 * Use it in any HTML page to make authenticated API calls.
 * 
 * Usage:
 * <script src="api-service.js"></script>
 * <script>
 *   // Login
 *   await apiService.auth.login(email, password);
 *   
 *   // Get memories
 *   const memories = await apiService.memories.getAll();
 *   
 *   // Create sticky note
 *   await apiService.stickyNotes.create({content: 'Hello', mood: 'happy'});
 * </script>
 */

const API_BASE_URL = 'http://localhost:5000/api';

const apiService = {
  // Get JWT token from localStorage
  getToken: () => localStorage.getItem('token'),
  
  // Check if user is authenticated
  isAuthenticated: () => !!localStorage.getItem('token'),
  
  // Standard fetch with auth header
  async request(endpoint, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    const token = apiService.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    if (response.status === 401) {
      // Token expired, logout user
      localStorage.clear();
      window.location.href = 'login.html';
      return null;
    }

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API Error');
    }

    return data;
  },

  // ============= AUTHENTICATION =============
  auth: {
    async register(email, password, relationshipType = 'couple') {
      return apiService.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({email, password, relationshipType})
      });
    },

    async login(email, password) {
      const data = await apiService.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({email, password})
      });
      
      if (data && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.user._id);
        localStorage.setItem('userEmail', data.user.email);
      }
      
      return data;
    },

    async getProfile() {
      return apiService.request('/auth/profile');
    },

    async connect(partnerEmail) {
      return apiService.request('/auth/connect', {
        method: 'POST',
        body: JSON.stringify({partnerEmail})
      });
    },

    logout() {
      localStorage.clear();
      window.location.href = 'login.html';
    }
  },

  // ============= MEMORIES =============
  memories: {
    async getAll() {
      return apiService.request('/memories');
    },

    async create(memoryData) {
      return apiService.request('/memories', {
        method: 'POST',
        body: JSON.stringify(memoryData)
      });
    },

    async update(id, memoryData) {
      return apiService.request(`/memories/${id}`, {
        method: 'PUT',
        body: JSON.stringify(memoryData)
      });
    },

    async delete(id) {
      return apiService.request(`/memories/${id}`, {
        method: 'DELETE'
      });
    }
  },

  // ============= STICKY NOTES =============
  stickyNotes: {
    async getAll() {
      return apiService.request('/sticky-notes');
    },

    async create(noteData) {
      // Mood options: angry, sad, funny, happy, love, sweet
      return apiService.request('/sticky-notes', {
        method: 'POST',
        body: JSON.stringify(noteData)
      });
    },

    async update(id, noteData) {
      return apiService.request(`/sticky-notes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(noteData)
      });
    },

    async delete(id) {
      return apiService.request(`/sticky-notes/${id}`, {
        method: 'DELETE'
      });
    }
  },

  // ============= LOVE LETTERS =============
  letters: {
    async getAll() {
      return apiService.request('/letters');
    },

    async create(letterData) {
      // Occasion options: anniversary, birthday, valentine, just-because, apology, confession
      return apiService.request('/letters', {
        method: 'POST',
        body: JSON.stringify(letterData)
      });
    },

    async update(id, letterData) {
      return apiService.request(`/letters/${id}`, {
        method: 'PUT',
        body: JSON.stringify(letterData)
      });
    },

    async send(id) {
      return apiService.request(`/letters/${id}/send`, {
        method: 'PATCH'
      });
    },

    async delete(id) {
      return apiService.request(`/letters/${id}`, {
        method: 'DELETE'
      });
    }
  },

  // ============= TRIPS =============
  trips: {
    async getAll() {
      return apiService.request('/trips');
    },

    async create(tripData) {
      // Duration options: 3, 5, 7, 10, 14 days
      // EndDate auto-calculated from startDate + duration
      return apiService.request('/trips', {
        method: 'POST',
        body: JSON.stringify(tripData)
      });
    },

    async update(id, tripData) {
      return apiService.request(`/trips/${id}`, {
        method: 'PUT',
        body: JSON.stringify(tripData)
      });
    },

    async delete(id) {
      return apiService.request(`/trips/${id}`, {
        method: 'DELETE'
      });
    }
  },

  // ============= CHECK-INS =============
  checkIns: {
    async getAll() {
      return apiService.request('/check-ins');
    },

    async create(checkInData) {
      // emotionalState: {love: 0-100, joy: 0-100, trust: 0-100, growth: 0-100}
      return apiService.request('/check-ins', {
        method: 'POST',
        body: JSON.stringify(checkInData)
      });
    },

    async getByDate(date) {
      // date format: YYYY-MM-DD
      return apiService.request(`/check-ins/date/${date}`);
    }
  },

  // ============= GOALS =============
  goals: {
    async getAll() {
      return apiService.request('/goals');
    },

    async create(goalData) {
      // Category options: relationship, personal, couple, family
      return apiService.request('/goals', {
        method: 'POST',
        body: JSON.stringify(goalData)
      });
    },

    async update(id, goalData) {
      return apiService.request(`/goals/${id}`, {
        method: 'PUT',
        body: JSON.stringify(goalData)
      });
    },

    async complete(id) {
      return apiService.request(`/goals/${id}/complete`, {
        method: 'PATCH'
      });
    },

    async delete(id) {
      return apiService.request(`/goals/${id}`, {
        method: 'DELETE'
      });
    }
  },

  // ============= WELLBEING =============
  wellbeing: {
    async getAll() {
      return apiService.request('/wellbeing');
    },

    async create(wellbeingData) {
      // Fields: emotional (0-100), connection (0-100), joy (0-100), balance (0-100)
      // overallScore auto-calculated as average
      return apiService.request('/wellbeing', {
        method: 'POST',
        body: JSON.stringify(wellbeingData)
      });
    },

    async getRange(startDate, endDate) {
      // Date format: YYYY-MM-DD
      return apiService.request(`/wellbeing/range/${startDate}/${endDate}`);
    },

    async update(id, wellbeingData) {
      return apiService.request(`/wellbeing/${id}`, {
        method: 'PUT',
        body: JSON.stringify(wellbeingData)
      });
    },

    async delete(id) {
      return apiService.request(`/wellbeing/${id}`, {
        method: 'DELETE'
      });
    }
  },

  // ============= HEALTH CHECK =============
  async healthCheck() {
    return fetch(`${API_BASE_URL}/health`)
      .then(r => r.json())
      .catch(() => ({ status: 'Backend is not running' }));
  }
};

// Auto check backend connection on page load
document.addEventListener('DOMContentLoaded', async () => {
  const health = await apiService.healthCheck();
  if (!health.status || health.status.includes('not running')) {
    console.warn('⚠️  Backend server not running. Start it with: npm run dev');
  } else {
    console.log('✅ Connected to LoveLoop Backend');
  }
});
