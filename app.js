const express = require('express');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const port = process.env.PORT || 10000;

app.use(express.json());

const ai = new GoogleGenAI();

app.get('/', (req, res) => {
  res.send('Heyyo :) Gemini LLM Backend is Live!');
});

app.get('/ask', async (req, res) => {
  const prompt = req.query.prompt || 'Say hello in a creative way!';
  const models = ['gemini-3.5-flash-lite', 'gemini-2.5-flash'];

  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
      return res.json({ model, prompt, reply: response.text });
    } catch (error) {
      if (error.status !== 503 && model === models[models.length - 1]) {
        return res.status(500).json({ error: error.message });
      }
    }
  }

  res.status(503).json({ error: 'All models are temporarily busy. Please refresh.' });
});

app.listen(port, () => {
  console.log(`Catch the action at http://localhost:${port}`);
});
