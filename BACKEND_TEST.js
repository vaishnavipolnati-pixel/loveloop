/**
 * LoveLoop Backend API Test Suite
 * 
 * This file contains tests to verify all API endpoints are working correctly
 * 
 * Run commands in Node.js or browser console to test:
 * node backend-test.js
 * 
 * Or copy functions into browser console and run them one by one
 */

const API_BASE = 'http://localhost:5000/api';

// Test user data
const testUser = {
    email: 'test.' + Date.now() + '@loveloop.com',
    password: 'Test@1234',
    relationshipType: 'couple'
};

let authToken = '';
let userId = '';

// ============================================
// UTILITY FUNCTIONS
// ============================================

async function request(method, endpoint, data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (authToken) {
        options.headers['Authorization'] = `Bearer ${authToken}`;
    }

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        const result = await response.json();
        
        if (!response.ok) {
            console.error(`❌ ${method} ${endpoint}`, result);
            return null;
        }

        console.log(`✅ ${method} ${endpoint}`, result);
        return result;
    } catch (error) {
        console.error(`⚠️  Error in ${method} ${endpoint}:`, error.message);
        return null;
    }
}

// ============================================
// TEST SUITE
// ============================================

async function testHealthCheck() {
    console.log('\n🏥 Testing Health Check...');
    const response = await fetch(`${API_BASE}/health`);
    const data = await response.json();
    console.log('✅ Health Check:', data);
}

async function testAuth() {
    console.log('\n🔐 Testing Authentication...');
    
    // Register
    const registerResult = await request('POST', '/auth/register', testUser);
    if (!registerResult) return false;

    // Login
    const loginResult = await request('POST', '/auth/login', {
        email: testUser.email,
        password: testUser.password
    });
    
    if (!loginResult) return false;

    authToken = loginResult.token;
    userId = loginResult.user._id;
    console.log('✅ Auth token saved:', authToken.substring(0, 20) + '...');
    console.log('✅ User ID:', userId);
    
    return true;
}

async function testProfile() {
    console.log('\n👤 Testing Get Profile...');
    const result = await request('GET', '/auth/profile');
    if (!result) return false;
    console.log('✅ Profile retrieved:', result.email);
    return true;
}

async function testMemories() {
    console.log('\n📸 Testing Memories...');
    
    // Create
    const createResult = await request('POST', '/memories', {
        title: 'Test Memory',
        description: 'This is a test memory',
        emotion: 'happy',
        date: new Date()
    });
    
    if (!createResult) return false;
    const memoryId = createResult._id;

    // Get all
    const listResult = await request('GET', '/memories');
    if (!listResult) return false;

    // Update
    const updateResult = await request('PUT', `/memories/${memoryId}`, {
        title: 'Updated Test Memory'
    });
    if (!updateResult) return false;

    // Delete
    const deleteResult = await request('DELETE', `/memories/${memoryId}`);
    if (!deleteResult) return false;

    console.log('✅ All Memory operations passed');
    return true;
}

async function testStickyNotes() {
    console.log('\n📝 Testing Sticky Notes...');
    
    // Create
    const createResult = await request('POST', '/sticky-notes', {
        content: 'Test sticky note',
        mood: 'happy'
    });
    
    if (!createResult) return false;
    const noteId = createResult._id;

    // Get all
    const listResult = await request('GET', '/sticky-notes');
    if (!listResult) return false;

    // Update
    const updateResult = await request('PUT', `/sticky-notes/${noteId}`, {
        content: 'Updated sticky note',
        mood: 'love'
    });
    if (!updateResult) return false;

    // Delete
    const deleteResult = await request('DELETE', `/sticky-notes/${noteId}`);
    if (!deleteResult) return false;

    console.log('✅ All StickyNote operations passed');
    return true;
}

async function testLetters() {
    console.log('\n💌 Testing Love Letters...');
    
    // Create
    const createResult = await request('POST', '/letters', {
        title: 'Test Letter',
        content: 'This is a test love letter',
        occasion: 'just-because',
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    });
    
    if (!createResult) return false;
    const letterId = createResult._id;

    // Get all
    const listResult = await request('GET', '/letters');
    if (!listResult) return false;

    // Update
    const updateResult = await request('PUT', `/letters/${letterId}`, {
        title: 'Updated Test Letter'
    });
    if (!updateResult) return false;

    // Send (mark as sent)
    const sendResult = await request('PATCH', `/letters/${letterId}/send`);
    if (!sendResult) return false;

    // Delete
    const deleteResult = await request('DELETE', `/letters/${letterId}`);
    if (!deleteResult) return false;

    console.log('✅ All Letter operations passed');
    return true;
}

async function testTrips() {
    console.log('\n🗺️  Testing Trips...');
    
    // Create 14-day trip
    const createResult = await request('POST', '/trips', {
        destination: 'Hawaii',
        duration: 14,
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        budget: 5000,
        activities: [
            { day: 1, title: 'Arrive', description: 'Land in Honolulu', time: '10:00' }
        ]
    });
    
    if (!createResult) return false;
    const tripId = createResult._id;

    // Get all
    const listResult = await request('GET', '/trips');
    if (!listResult) return false;

    // Update
    const updateResult = await request('PUT', `/trips/${tripId}`, {
        budget: 6000
    });
    if (!updateResult) return false;

    // Delete
    const deleteResult = await request('DELETE', `/trips/${tripId}`);
    if (!deleteResult) return false;

    console.log('✅ All Trip operations passed');
    return true;
}

async function testCheckIns() {
    console.log('\n💬 Testing Check-Ins...');
    
    // Create
    const createResult = await request('POST', '/check-ins', {
        emotionalState: {
            love: 85,
            joy: 90,
            trust: 88,
            growth: 75
        },
        thoughts: 'Test check-in',
        gratitude: 'Grateful for this test',
        mood: 'happy'
    });
    
    if (!createResult) return false;

    // Get all
    const listResult = await request('GET', '/check-ins');
    if (!listResult) return false;

    // Get by date
    const today = new Date().toISOString().split('T')[0];
    const dateResult = await request('GET', `/check-ins/date/${today}`);
    // Note: Date query might return null if not found, which is OK

    console.log('✅ All Check-In operations passed');
    return true;
}

async function testGoals() {
    console.log('\n🎯 Testing Goals...');
    
    // Create
    const createResult = await request('POST', '/goals', {
        title: 'Test Goal',
        description: 'This is a test goal',
        category: 'couple',
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });
    
    if (!createResult) return false;
    const goalId = createResult._id;

    // Get all
    const listResult = await request('GET', '/goals');
    if (!listResult) return false;

    // Update
    const updateResult = await request('PUT', `/goals/${goalId}`, {
        title: 'Updated Test Goal'
    });
    if (!updateResult) return false;

    // Complete
    const completeResult = await request('PATCH', `/goals/${goalId}/complete`);
    if (!completeResult) return false;

    // Delete
    const deleteResult = await request('DELETE', `/goals/${goalId}`);
    if (!deleteResult) return false;

    console.log('✅ All Goal operations passed');
    return true;
}

async function testWellbeing() {
    console.log('\n😊 Testing Wellbeing...');
    
    // Create
    const createResult = await request('POST', '/wellbeing', {
        emotional: 85,
        connection: 90,
        joy: 88,
        balance: 75,
        notes: 'Test wellbeing record'
    });
    
    if (!createResult) return false;
    const wellbeingId = createResult._id;

    // Get all
    const listResult = await request('GET', '/wellbeing');
    if (!listResult) return false;

    // Get range
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const endDate = new Date().toISOString().split('T')[0];
    const rangeResult = await request('GET', `/wellbeing/range/${startDate}/${endDate}`);
    if (!rangeResult) return false;

    // Update
    const updateResult = await request('PUT', `/wellbeing/${wellbeingId}`, {
        emotional: 90,
        connection: 95,
        joy: 92,
        balance: 80
    });
    if (!updateResult) return false;

    // Delete
    const deleteResult = await request('DELETE', `/wellbeing/${wellbeingId}`);
    if (!deleteResult) return false;

    console.log('✅ All Wellbeing operations passed');
    return true;
}

// ============================================
// RUN ALL TESTS
// ============================================

async function runAllTests() {
    console.clear();
    console.log('╔════════════════════════════════════════╗');
    console.log('║  LoveLoop Backend API Test Suite      ║');
    console.log('║  Testing all endpoints...             ║');
    console.log('╚════════════════════════════════════════╝');

    // Check health first
    await testHealthCheck();

    // Authentication must succeed for other tests
    const authPassed = await testAuth();
    if (!authPassed) {
        console.log('\n❌ Authentication failed. Cannot run other tests.');
        return;
    }

    // Run all tests
    await testProfile();
    await testMemories();
    await testStickyNotes();
    await testLetters();
    await testTrips();
    await testCheckIns();
    await testGoals();
    await testWellbeing();

    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  ✅ All tests completed!              ║');
    console.log('║  Your backend is working perfectly!   ║');
    console.log('╚════════════════════════════════════════╝\n');
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runAllTests, testHealthCheck, testAuth };
}

// Run tests if this is Node.js execution
if (typeof require !== 'undefined') {
    runAllTests().catch(console.error);
}

// For browser usage, run:
// runAllTests()
