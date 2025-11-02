const express = require('express');
const auth = require('../middleware/auth');
const Message = require('../models/Message');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  const messages = await Message.find({ sender: req.user._id }).sort({ createdAt: 1 });
  res.json({ messages });
});

router.post('/', auth, async (req, res) => {
  try {
    const { text } = req.body;
    
    // Save user message
    const userMessage = new Message({ sender: req.user._id, text, type: 'user' });
    await userMessage.save();

    // AI Response logic
    let aiResponse = '';
    const lowerText = text.toLowerCase();

    if (lowerText.includes('schedule')) {
      aiResponse = "Here's your schedule for this week:\n\n📅 Monday: Data Structures (9-11 AM), Algorithms Lab (2-4 PM)\n📅 Tuesday: Database Systems (10-12 PM), Web Development (3-5 PM)\n📅 Wednesday: Faculty Meeting (10 AM), Research Work\n📅 Thursday: Machine Learning (9-11 AM), Project Discussion (2-4 PM)\n📅 Friday: Software Engineering (11-1 PM), Office Hours (3-5 PM)";
    } else if (lowerText.includes('attendance')) {
      aiResponse = "Your current attendance status:\n\n✅ Data Structures: 92%\n✅ Algorithms: 88%\n✅ Database Systems: 95%\n✅ Web Development: 90%\n\nOverall: 91.25% - Excellent!";
    } else if (lowerText.includes('assignment')) {
      aiResponse = "Upcoming assignments:\n\n📝 Data Structures: Binary Tree Implementation (Due: 3 days)\n📝 Algorithms: Sorting Algorithms Analysis (Due: 1 week)\n📝 Web Development: React Portfolio (Due: 2 weeks)\n\nWould you like me to help with any specific assignment?";
    } else {
      aiResponse = "Hello! I'm your College AI Assistant. I can help you with schedules, attendance, assignments, grades, and general college information. What would you like to know?";
    }

    const assistantMessage = new Message({ sender: req.user._id, text: aiResponse, type: 'assistant' });
    await assistantMessage.save();

    res.json({ userMessage, assistantMessage });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;