const axios = require('axios');

class AIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.baseURL = 'https://api.openai.com/v1';
  }

  async generateResponse(prompt, context = {}) {
    try {
      const response = await axios.post(`${this.baseURL}/chat/completions`, {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful college AI assistant. Provide educational support, answer questions about courses, help with assignments, and offer study guidance."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI Service Error:', error);
      // Fallback responses
      return "I'm currently unable to process your request. Please try again later or contact support.";
    }
  }

  async generateStudyRecommendations(userId, courseData) {
    const prompt = `Based on the following course data: ${JSON.stringify(courseData)}, provide personalized study recommendations and learning paths.`;
    return await this.generateResponse(prompt);
  }

  async analyzeProgress(performanceData) {
    const prompt = `Analyze this academic performance data and provide insights: ${JSON.stringify(performanceData)}`;
    return await this.generateResponse(prompt);
  }
}

module.exports = new AIService();