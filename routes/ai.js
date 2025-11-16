const express = require('express');
const axios = require('axios');
const auth = require('../middleware/auth');
const router = express.Router();

// AI Suggestions endpoint
router.post('/suggestions', auth, async (req, res) => {
  try {
    const { text, section, type, resumeContext } = req.body;

    // In production, you would use your OpenAI API key
    const openaiApiKey = process.env.OPENAI_API_KEY;
    
    if (!openaiApiKey) {
      // Return mock suggestions if no API key
      return res.json({
        suggestions: generateFallbackSuggestions(text, type)
      });
    }

    const prompt = createPrompt(text, section, type, resumeContext);
    
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
      temperature: 0.7,
      n: 3 // Number of suggestions
    }, {
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json'
      }
    });

    const suggestions = response.data.choices.map(choice => 
      choice.message.content.trim()
    );

    res.json({ suggestions });
  } catch (error) {
    console.error('AI Suggestion Error:', error);
    // Return fallback suggestions
    res.json({
      suggestions: generateFallbackSuggestions(req.body.text, req.body.type)
    });
  }
});

function createPrompt(text, section, type, resumeContext) {
  const prompts = {
    improve: `Improve the following ${section} text for a resume. Make it more professional, use strong action verbs, and quantify achievements where possible. Return only the improved version: ${text}`,
    shorten: `Make this ${section} text more concise while keeping the key information and impact. Return a shorter version: ${text}`,
    expand: `Expand this ${section} text with more details, specific examples, and additional context. Return an expanded version: ${text}`
  };

  return prompts[type] || prompts.improve;
}

function generateFallbackSuggestions(text, type) {
  // Simple fallback suggestions
  const fallbacks = {
    improve: [
      `Enhanced: ${text} with measurable results and professional terminology.`,
      `Improved version focusing on achievements and impact in ${text}.`,
      `Professional rewrite emphasizing skills and accomplishments from ${text}.`
    ],
    shorten: [
      `Concise: ${text.substring(0, Math.min(100, text.length))}...`,
      `Shortened version highlighting key points from original text.`,
      `Brief summary capturing essential information.`
    ],
    expand: [
      `Expanded: ${text}. Additional details include specific technologies used, team size, and project outcomes.`,
      `Detailed version with comprehensive context and examples.`,
      `In-depth description including methodologies and results.`
    ]
  };

  return fallbacks[type] || fallbacks.improve;
}

module.exports = router;