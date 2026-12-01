import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { storageService } from '../services/storageService.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { search = '', symptom = '', triage = '' } = req.query;
    let records = await storageService.getHealthRecords();

    if (search) {
      const q = String(search).toLowerCase();
      records = records.filter(
        (r) =>
          (r.transcript || '').toLowerCase().includes(q) ||
          (r.recommendation || '').toLowerCase().includes(q) ||
          (r.symptoms || []).some((s) => s.toLowerCase().includes(q))
      );
    }

    if (symptom) {
      const sQuery = String(symptom).toLowerCase();
      records = records.filter((r) =>
        (r.symptoms || []).some((s) => s.toLowerCase().includes(sQuery))
      );
    }

    if (triage) {
      records = records.filter((r) => r.triageCategory === String(triage).toUpperCase());
    }

    res.json({ success: true, data: records });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.transcript && (!Array.isArray(body.symptoms) || body.symptoms.length === 0)) {
      return res.status(400).json({
        success: false,
        error: 'Provide either a transcript or at least one symptom.'
      });
    }

    const newRecord = {
      id: body.id || `rec-${uuidv4().slice(0, 8)}`,
      isSample: false,
      timestamp: body.timestamp || new Date().toISOString(),
      language: body.language || 'en',
      transcript: body.transcript || '',
      symptoms: Array.isArray(body.symptoms) ? body.symptoms : [],
      severity: body.severity || 'Not specified',
      duration: body.duration || 'Not specified',
      associatedSymptoms: Array.isArray(body.associatedSymptoms) ? body.associatedSymptoms : [],
      existingMedications: Array.isArray(body.existingMedications) ? body.existingMedications : [],
      medicalHistory: Array.isArray(body.medicalHistory) ? body.medicalHistory : [],
      icd10References: Array.isArray(body.icd10References) ? body.icd10References : [],
      triageCategory: body.triageCategory || 'AMBER',
      recommendation: body.recommendation || 'Monitor symptoms and consult a clinician if persistent.'
    };

    const saved = await storageService.addHealthRecord(newRecord);
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const updated = await storageService.updateHealthRecord(req.params.id, req.body || {});
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Health record not found.' });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await storageService.deleteHealthRecord(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Health record not found.' });
    }
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

export default router;
