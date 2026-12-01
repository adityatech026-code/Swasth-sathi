import { Router } from 'express';
import { evaluateTriage } from '../engines/triageEngine.js';

const router = Router();

router.post('/evaluate', (req, res, next) => {
  try {
    const {
      symptoms = [],
      severity = null,
      duration = null,
      redFlags = [],
      existingMedications = [],
      medicalHistory = []
    } = req.body || {};

    if (!Array.isArray(symptoms)) {
      return res.status(400).json({
        success: false,
        error: 'Field "symptoms" must be an array of symptom strings.'
      });
    }

    const triage = evaluateTriage({
      symptoms,
      severity,
      duration,
      redFlags,
      existingMedications,
      medicalHistory
    });

    res.json({
      success: true,
      data: triage
    });
  } catch (err) {
    next(err);
  }
});

export default router;
