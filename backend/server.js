const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Database connection (optional for now)
// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/college_ai', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('MongoDB connected successfully'))
// .catch(err => console.log('MongoDB connection error:', err));

// ✅ ADD THIS TEST ROUTE
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// ✅ ADD A SIMPLE ROOT ROUTE
app.get('/', (req, res) => {
  res.json({ message: 'College AI Assistant Backend API' });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  
  // Simple authentication
  if (email && password) {
    const user = {
      id: 1,
      name: role === 'faculty' ? 'Dr. Professor' : 'John Student',
      email: email,
      role: role,
      avatar: '/assets/avatar.png'
    };
    
    res.json({
      success: true,
      user: user,
      token: 'sample-jwt-token'
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

// AI Chat endpoint
app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  
  // If an OpenAI API key is provided in environment, proxy to OpenAI Chat API
  const OPENAI_KEY = process.env.OPENAI_API_KEY;
  if (OPENAI_KEY) {
    // Use fetch (Node 18+). If not available, this will error and fall back to simple responder below.
    (async () => {
      try {
        const prompt = [{ role: 'user', content: message }];
        const resp = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENAI_KEY}`
          },
          body: JSON.stringify({ model: 'gpt-3.5-turbo', messages: prompt, max_tokens: 800 })
        });

        if (!resp.ok) {
          const errText = await resp.text();
          console.error('OpenAI error:', errText);
          // fall back to simple responder
        } else {
          const data = await resp.json();
          const text = data?.choices?.[0]?.message?.content?.trim();
          if (text) {
            return res.json({ success: true, response: text, timestamp: new Date().toISOString() });
          }
        }
      } catch (err) {
        console.error('OpenAI request failed:', err.message || err);
      }

      // fallback to simple responder if OpenAI fails
      const fallback = simpleAiResponse(message);
      return res.json({ success: true, response: fallback, timestamp: new Date().toISOString() });
    })();
    return;
  }

  // No OpenAI key — use simple built-in responder
  const response = simpleAiResponse(message);
  res.json({ success: true, response, timestamp: new Date().toISOString() });
});

// simple local responder function
function simpleAiResponse(message) {
  const responses = {
    'assignment': 'I can help you with assignments. Go to the Course Management section to view your pending assignments.',
    'schedule': 'Check your campus schedule in the Calendar section. You can see all your classes and events there.',
    'course': 'You can manage all your courses in the Course Management section.',
    'deadline': 'I\'ll remind you of upcoming deadlines. Make sure to check the Assignments section regularly.',
    'help': 'I can help with: course management, assignment tracking, schedule viewing, and progress analytics.'
  };
  const lowerMessage = (message || '').toLowerCase();
  let response = 'I\'m here to help with your college needs. Ask me about courses, assignments, or schedule.';
  for (const [keyword, aiResponse] of Object.entries(responses)) {
    if (lowerMessage.includes(keyword)) {
      response = aiResponse;
      break;
    }
  }
  return response;
}

// Progress analytics
app.get('/api/analytics/progress', (req, res) => {
  res.json({
    success: true,
    analytics: {
      completedAssignments: 5,
      pendingAssignments: 3,
      averageGrade: 85,
      attendance: 92
    }
  });
});

// Course routes
app.get('/api/courses', (req, res) => {
  res.json({
    success: true,
    courses: [
      {
        id: 1,
        name: "Introduction to Computer Science",
        code: "CS101",
        instructor: "Dr. Smith",
        schedule: "Mon, Wed 10:00 AM"
      }
    ]
  });
});

// Start server
const PORT = 8080; // Force port 8080

// Error handling for the server
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`⚠️ Port ${PORT} is already in use. Please try a different port.`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🎓 College AI Assistant Backend running on http://localhost:8080`);
  console.log(`✅ Test endpoint: http://localhost:8080/api/test`);
  console.log(`✅ API root: http://localhost:8080/`);
});