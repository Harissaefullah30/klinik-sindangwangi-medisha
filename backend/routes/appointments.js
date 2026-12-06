import express from 'express';
import mongoose from 'mongoose';
import Appointment, { STATUSES } from '../models/Appointment.js';
import Patient from '../models/Patient.js';

const router = express.Router();

function createHttpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

async function ensurePatientExists(patientId) {
  if (!patientId || !mongoose.Types.ObjectId.isValid(patientId)) {
    throw createHttpError(400, 'Format ID pasien tidak valid.');
  }
  const exists = await Patient.exists({ _id: patientId });
  if (!exists) {
    throw createHttpError(404, 'Pasien yang dipilih tidak ditemukan.');
  }
}

function parseScheduledDate(rawDate) {
  if (rawDate === undefined || rawDate === null || rawDate === '') {
    throw createHttpError(400, 'Tanggal dan jam konsultasi wajib diisi.');
  }
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    throw createHttpError(400, 'Format tanggal dan jam konsultasi tidak valid.');
  }
  return parsed;
}

// GET /api/appointments - Daftar jadwal konsultasi (populate nama & no. HP pasien, urut scheduledAt)
router.get('/', async (req, res, next) => {
  try {
    const statusParam = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const filter = {};

    if (statusParam && statusParam !== 'semua') {
      if (!STATUSES.includes(statusParam)) {
        throw createHttpError(400, `Filter status tidak valid. Gunakan: ${STATUSES.join(', ')}.`);
      }
      filter.status = statusParam;
    }

    const appointments = await Appointment.find(filter)
      .populate('patient', 'name phone')
      .sort({ scheduledAt: 1 });

    res.status(200).json(appointments);
  } catch (err) {
    next(err);
  }
});

// POST /api/appointments - Buat jadwal konsultasi baru
router.post('/', async (req, res, next) => {
  try {
    const { patient, service, doctor, scheduledAt, status, notes } = req.body ?? {};

    await ensurePatientExists(patient);
    const parsedDate = parseScheduledDate(scheduledAt);

    const created = await Appointment.create({
      patient,
      service,
      doctor: typeof doctor === 'string' ? doctor.trim() : doctor,
      scheduledAt: parsedDate,
      ...(status !== undefined ? { status } : {}),
      notes: typeof notes === 'string' ? notes.trim() : '',
    });

    await created.populate('patient', 'name phone');
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// PUT /api/appointments/:id - Perbarui jadwal konsultasi (mendukung pembaruan penuh maupun parsial seperti status)
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createHttpError(400, 'Format ID jadwal tidak valid.');
    }

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      throw createHttpError(404, 'Jadwal konsultasi tidak ditemukan.');
    }

    const body = req.body ?? {};
    const has = (key) => Object.prototype.hasOwnProperty.call(body, key);

    if (has('patient')) {
      await ensurePatientExists(body.patient);
      appointment.patient = body.patient;
    }

    if (has('service')) {
      appointment.service = body.service;
    }

    if (has('doctor')) {
      appointment.doctor = typeof body.doctor === 'string' ? body.doctor.trim() : body.doctor;
    }

    if (has('scheduledAt')) {
      appointment.scheduledAt = parseScheduledDate(body.scheduledAt);
    }

    if (has('status')) {
      appointment.status = body.status;
    }

    if (has('notes')) {
      appointment.notes = typeof body.notes === 'string' ? body.notes.trim() : '';
    }

    await appointment.save();
    await appointment.populate('patient', 'name phone');

    res.status(200).json(appointment);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/appointments/:id - Hapus jadwal konsultasi
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createHttpError(400, 'Format ID jadwal tidak valid.');
    }

    const deleted = await Appointment.findByIdAndDelete(id);
    if (!deleted) {
      throw createHttpError(404, 'Jadwal konsultasi tidak ditemukan.');
    }

    res.status(200).json({
      message: 'Jadwal konsultasi berhasil dihapus.',
      deletedId: id,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
