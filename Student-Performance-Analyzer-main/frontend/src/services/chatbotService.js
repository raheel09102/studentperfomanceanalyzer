import axios from 'axios';

const API_URL = 'https://api.deepseek.com/v1';  // Replace with the actual Deepseek API endpoint

const chatbotService = {
  sendMessage: async (message) => {
    try {
      const response = await axios.post(`${API_URL}/chat/completions`, {
        model: "deepseek-chat",
        messages: [
          {
            role: "user",
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 800
      }, {
        headers: {
          'Authorization': `Bearer ${process.env.REACT_APP_DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      return {
        message: response.data.choices[0].message.content,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error sending message to Deepseek:', error);
      throw error.response?.data || { message: 'Could not process message' };
    }
  }
};

export default chatbotService; 