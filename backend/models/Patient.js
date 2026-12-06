import mongoose from 'mongoose';

export const GENDERS = ['Laki-laki', 'Perempuan'];

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama pasien wajib diisi.'],
      trim: true,
      minlength: [2, 'Nama pasien minimal 2 karakter.'],
      maxlength: [120, 'Nama pasien maksimal 120 karakter.'],
    },
    age: {
      type: Number,
      required: [true, 'Usia pasien wajib diisi.'],
      min: [0, 'Usia pasien minimal 0 tahun.'],
      max: [130, 'Usia pasien maksimal 130 tahun.'],
      validate: {
        validator: Number.isInteger,
        message: 'Usia pasien harus berupa bilangan bulat.',
      },
    },
    gender: {
      type: String,
      required: [true, 'Jenis kelamin wajib dipilih.'],
      enum: {
        values: GENDERS,
        message: 'Jenis kelamin harus Laki-laki atau Perempuan.',
      },
    },
    phone: {
      type: String,
      required: [true, 'Nomor HP wajib diisi.'],
      trim: true,
      minlength: [8, 'Nomor HP minimal 8 karakter.'],
      maxlength: [20, 'Nomor HP maksimal 20 karakter.'],
    },
    complaint: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Keluhan maksimal 500 karakter.'],
    },
  },
  {
    timestamps: true,
  }
);

const Patient = mongoose.model('Patient', patientSchema);

export default Patient;
