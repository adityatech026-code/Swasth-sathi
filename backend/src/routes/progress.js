import { Router } from 'express';
import { storageService } from '../services/storageService.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const records = await storageService.getHealthRecords();
    const userRecords = records.filter((r) => !r.isSample);
    const sampleRecords = records.filter((r) => r.isSample);

    const symptomCounts = {};
    for (const r of records) {
      for (const s of r.symptoms || []) {
        symptomCounts[s] = (symptomCounts[s] || 0) + 1;
      }
    }

    const commonSymptoms = Object.entries(symptomCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    res.json({
      success: true,
      data: {
        totalConsultations: records.length,
        userEnteredCount: userRecords.length,
        sampleCount: sampleRecords.length,
        commonSymptoms,
        weeklyActivity: [
          { day: 'Mon', consultations: 1, hydrationLitres: 2.1, sleepHours: 7.0, isSample: true },
          { day: 'Tue', consultations: 0, hydrationLitres: 2.4, sleepHours: 7.5, isSample: true },
          { day: 'Wed', consultations: 1, hydrationLitres: 1.9, sleepHours: 6.5, isSample: true },
          { day: 'Thu', consultations: 0, hydrationLitres: 2.6, sleepHours: 7.8, isSample: true },
          { day: 'Fri', consultations: 1, hydrationLitres: 2.2, sleepHours: 6.8, isSample: true },
          { day: 'Sat', consultations: 1, hydrationLitres: 2.5, sleepHours: 8.0, isSample: true },
          { day: 'Sun', consultations: userRecords.length, hydrationLitres: 2.3, sleepHours: 7.2, isSample: userRecords.length === 0 }
        ],
        severityTrend: [
          { date: 'Nov 22', severityScore: 1, label: 'Mild', isSample: true },
          { date: 'Nov 24', severityScore: 1, label: 'Mild', isSample: true },
          { date: 'Nov 26', severityScore: 2, label: 'Moderate', isSample: true },
          { date: 'Nov 28', severityScore: 1, label: 'Mild', isSample: true }
        ]
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
