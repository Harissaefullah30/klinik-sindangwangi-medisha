import express from 'express';
import mongoose from 'mongoose';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';

const router = express.Router();

function createHttpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parsePatientPayload(body, { partial = false } = {}) {
  const payload = {};
  const has = (key) => Object.prototype.hasOwnProperty.call(body ?? {}, key);

  if (!partial || has('name')) {
    payload.name = typeof body?.name === 'string' ? body.name.trim() : body?.name;
  }

  if (!partial || has('age')) {
    const rawAge = body?.age;
    if (rawAge === undefined || rawAge === null || rawAge === '') {
      throw createHttpError(400, 'Usia pasien wajib diisi.');
    }
    const parsedAge = Number(rawAge);
    if (!Number.isFinite(parsedAge) || !Number.isInteger(parsedAge)) {
      throw createHttpError(400, 'Usia pasien harus berupa bilangan bulat antara 0 hingga 130.');
    }
    if (parsedAge < 0 || parsedAge > 130) {
      throw createHttpError(400, 'Usia pasien harus berada di antara 0 hingga 130 tahun.');
    }
    payload.age = parsedAge;
  }

  if (!partial || has('gender')) {
    payload.gender = body?.gender;
  }

  if (!partial || has('phone')) {
    payload.phone = typeof body?.phone === 'string' ? body.phone.trim() : body?.phone;
  }

  if (!partial || has('complaint')) {
    payload.complaint = typeof body?.complaint === 'string' ? body.complaint.trim() : '';
  }

  return payload;
}

// GET /api/patients - Daftar pasien (opsional filter ?q= nama atau no. HP)
router.get('/', async (req, res, next) => {
  try {
    const queryText = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const filter = {};

    if (queryText) {
      const regex = new RegExp(escapeRegex(queryText), 'i');
      filter.$or = [{ name: regex }, { phone: regex }];
    }

    const patients = await Patient.find(filter).sort({ createdAt: -1 });
    res.status(200).json(patients);
  } catch (err) {
    next(err);
  }
});

// POST /api/patients - Tambah pasien baru
router.post('/', async (req, res, next) => {
  try {
    const payload = parsePatientPayload(req.body);
    const patient = await Patient.create(payload);
    res.status(201).json(patient);
  } catch (err) {
    next(err);
  }
});

// PUT /api/patients/:id - Perbarui data pasien
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createHttpError(400, 'Format ID pasien tidak valid.');
    }

    const payload = parsePatientPayload(req.body, { partial: true });
    const updatedPatient = await Patient.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updatedPatient) {
      throw createHttpError(404, 'Data pasien tidak ditemukan.');
    }

    res.status(200).json(updatedPatient);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/patients/:id - Hapus pasien beserta seluruh jadwal miliknya
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createHttpError(400, 'Format ID pasien tidak valid.');
    }

    const patient = await Patient.findById(id);
    if (!patient) {
      throw createHttpError(404, 'Data pasien tidak ditemukan.');
    }

    const deleteResult = await Appointment.deleteMany({ patient: id });
    await Patient.findByIdAndDelete(id);

    res.status(200).json({
      message: `Pasien "${patient.name}" dan ${deleteResult.deletedCount} jadwal terkait berhasil dihapus.`,
      deletedId: id,
      deletedAppointmentsCount: deleteResult.deletedCount,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
