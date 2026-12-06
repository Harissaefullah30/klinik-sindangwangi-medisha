import mongoose from 'mongoose';

export const SERVICES = [
  'Konsultasi Umum',
  'Gigi & Mulut',
  'Kandungan',
  'Anak',
  'Penyakit Dalam',
  'Laboratorium',
];

export const STATUSES = ['menunggu', 'selesai', 'batal'];

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'Pasien wajib dipilih.'],
    },
    service: {
      type: String,
      required: [true, 'Layanan konsultasi wajib dipilih.'],
      enum: {
        values: SERVICES,
        message: `Layanan harus salah satu dari: ${SERVICES.join(', ')}.`,
      },
    },
    doctor: {
      type: String,
      required: [true, 'Nama dokter wajib diisi.'],
      trim: true,
      minlength: [2, 'Nama dokter minimal 2 karakter.'],
      maxlength: [120, 'Nama dokter maksimal 120 karakter.'],
    },
    scheduledAt: {
      type: Date,
      required: [true, 'Tanggal dan jam konsultasi wajib diisi.'],
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: `Status harus salah satu dari: ${STATUSES.join(', ')}.`,
      },
      default: 'menunggu',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Catatan maksimal 500 karakter.'],
    },
  },
  {
    timestamps: true,
  }
);

appointmentSchema.index({ scheduledAt: 1 });
appointmentSchema.index({ patient: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
