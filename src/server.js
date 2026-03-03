import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static('public'));

const defaultModels = [
  'claude-3-5-haiku-latest',
  'claude-3-5-sonnet-latest',
  'claude-3-7-sonnet-latest'
];

const configuredModels = process.env.CLAUDE_MODELS
  ? process.env.CLAUDE_MODELS.split(',').map((m) => m.trim()).filter(Boolean)
  : defaultModels;

const anthropic = process.env.CLAUDE_API_KEY
  ? new Anthropic({ apiKey: process.env.CLAUDE_API_KEY })
  : null;

app.get('/api/models', (_req, res) => {
  res.json({
    provider: anthropic ? 'anthropic-api' : 'not-configured',
    models: configuredModels
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    if (!anthropic) {
      return res.status(400).json({
        error: 'Chưa cấu hình CLAUDE_API_KEY. Ropilot cần API key Anthropic để gọi model.'
      });
    }

    const { model, message, systemPrompt } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Thiếu message hợp lệ.' });
    }

    const selectedModel = configuredModels.includes(model) ? model : configuredModels[0];

    const response = await anthropic.messages.create({
      model: selectedModel,
      max_tokens: 1024,
      system: systemPrompt || 'You are Ropilot, a practical Vietnamese coding assistant.',
      messages: [{ role: 'user', content: message }]
    });

    const text = response.content
      .filter((item) => item.type === 'text')
      .map((item) => item.text)
      .join('\n');

    res.json({ model: selectedModel, answer: text, raw: response });
  } catch (error) {
    res.status(500).json({
      error: 'Lỗi khi gọi Claude',
      details: error?.message || 'Unknown error'
    });
  }
});

app.listen(port, () => {
  console.log(`Ropilot đang chạy tại http://localhost:${port}`);
});
