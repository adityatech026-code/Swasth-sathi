import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { analyzeHabits, INDIAN_WEEKLY_MEAL_PLAN } from '../services/habitCoachService.js';
import { storageService } from '../services/storageService.js';
import { notificationAdapter } from '../adapters/integrations.js';
import { requireNonEmptyString } from '../middleware/validate.js';

const router = Router();

router.get('/plan', async (_req, res, next) => {
  try {
    const reminders = await storageService.getReminders();
    res.json({
      success: true,
      data: {
        mealPlan: INDIAN_WEEKLY_MEAL_PLAN,
        reminders
      }
    });
  } catch (err) {
    next(err);
  }
});

router.post('/analyze', requireNonEmptyString('text'), (req, res, next) => {
  try {
    const analysis = analyzeHabits(req.body.text);
    res.json({ success: true, data: analysis });
  } catch (err) {
    next(err);
  }
});

router.post('/reminders', requireNonEmptyString('title'), async (req, res, next) => {
  try {
    const { title, time = '09:00 AM', category = 'General', channel = 'in_app' } = req.body;
    const reminder = {
      id: `rem-${uuidv4().slice(0, 8)}`,
      isSample: false,
      title: title.trim(),
      time,
      category,
      enabled: true
    };
    await storageService.addReminder(reminder);
    const delivery = await notificationAdapter.sendReminder({ channel, title, time });
    res.status(201).json({
      success: true,
      data: {
        reminder,
        delivery
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
