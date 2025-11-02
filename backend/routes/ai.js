const express = require('express');
const AIService = require('../services/aiService');
const auth = require('../middleware/auth');

const router = express.Router();

// AI Chat endpoint
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, context } = req.body;
    
    const response = await AIService.generateResponse(message, context);
    
    res.json({
      success: true,
      response: response
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error processing AI request'
    });
  }
});

// Study recommendations
router.post('/study-recommendations', auth, async (req, res) => {
  try {
    const { courseData } = req.body;
    
    const recommendations = await AIService.generateStudyRecommendations(req.user.id, courseData);
    
    res.json({
      success: true,
      recommendations: recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating recommendations'
    });
  }
});

module.exports = router;