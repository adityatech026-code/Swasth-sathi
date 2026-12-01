import { Router } from 'express';
import { aiService, setRuntimeGeminiKey } from '../services/aiService.js';
import { requireNonEmptyString } from '../middleware/validate.js';

const router = Router();

router.get('/ai-status', (_req, res) => {
  res.json({
    success: true,
    data: {
      provider: aiService.providerName,
      isFullLlm: aiService.isExternalConnected
    }
  });
});

router.post('/configure-llm', (req, res) => {
  const { apiKey = '' } = req.body || {};
  const result = setRuntimeGeminiKey(String(apiKey));
  res.json({ success: true, data: result });
});

router.post('/analyze', requireNonEmptyString('text'), async (req, res, next) => {
  try {
    const { text, previousContext = {}, language = 'en', history = [] } = req.body;
    const analysis = await aiService.analyzeConversation({
      text,
      previousContext,
      language,
      history
    });
    res.json({
      success: true,
      data: analysis
    });
  } catch (err) {
    next(err);
  }
});

export default router;
