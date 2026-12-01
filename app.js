const express = require('express');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const port = process.env.PORT || 10000;

app.use(express.json());

// Automatically reads GEMINI_API_KEY from Render's Environment Variables
const ai = new GoogleGenAI();

app.get('/', (req, res) => {
  res.send('Heyyo :) Gemini LLM Backend is Live!');
});

// Test in browser: /ask?prompt=Explain Docker in one sentence
app.get('/ask', async (req, res) => {
  try {
    const prompt = req.query.prompt || 'Say hello in a creative way!';
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });
    res.json({ prompt, reply: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Catch the action at http://localhost:${port}`);
});
