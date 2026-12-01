import { Router } from 'express';
import { storageService } from '../services/storageService.js';

const router = Router();

router.get('/doctors', async (req, res, next) => {
  try {
    const { city = '', specialty = '', q = '' } = req.query;
    let doctors = await storageService.getDoctors();

    if (city) {
      const c = String(city).toLowerCase();
      doctors = doctors.filter((d) => d.city.toLowerCase().includes(c));
    }
    if (specialty) {
      const s = String(specialty).toLowerCase();
      doctors = doctors.filter((d) => d.specialty.toLowerCase().includes(s));
    }
    if (q) {
      const query = String(q).toLowerCase();
      doctors = doctors.filter(
        (d) =>
          d.name.toLowerCase().includes(query) ||
          d.specialty.toLowerCase().includes(query) ||
          d.clinic.toLowerCase().includes(query) ||
          d.city.toLowerCase().includes(query)
      );
    }

    res.json({
      success: true,
      meta: {
        isSampleData: true,
        disclaimer: 'Sample directory listings for demonstration. Connect Practo/Google Maps APIs for live data.'
      },
      data: doctors
    });
  } catch (err) {
    next(err);
  }
});

router.get('/labs', async (req, res, next) => {
  try {
    const { city = '', q = '' } = req.query;
    let labs = await storageService.getLabs();

    if (city) {
      const c = String(city).toLowerCase();
      labs = labs.filter((l) => l.city.toLowerCase().includes(c));
    }
    if (q) {
      const query = String(q).toLowerCase();
      labs = labs.filter(
        (l) =>
          l.name.toLowerCase().includes(query) ||
          l.city.toLowerCase().includes(query) ||
          (l.popularPackages || []).some((p) => p.toLowerCase().includes(query))
      );
    }

    res.json({
      success: true,
      meta: {
        isSampleData: true,
        disclaimer: 'Sample diagnostic lab listings for demonstration.'
      },
      data: labs
    });
  } catch (err) {
    next(err);
  }
});

export default router;
