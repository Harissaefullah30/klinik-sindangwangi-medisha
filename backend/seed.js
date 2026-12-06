import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Patient from './models/Patient.js';
import Appointment from './models/Appointment.js';

export const SEED_PATIENTS = [
  {
    name: 'Siti Rahmawati',
    age: 31,
    gender: 'Perempuan',
    phone: '0812-0000-0101',
    complaint: 'Pemeriksaan kehamilan trimester kedua dan kontrol vitamin.',
  },
  {
    name: 'Ahmad Fauzan',
    age: 42,
    gender: 'Laki-laki',
    phone: '0812-0000-0102',
    complaint: 'Nyeri ulu hati dan pusing sejak dua hari terakhir.',
  },
  {
    name: 'Dewi Kartika Sari',
    age: 27,
    gender: 'Perempuan',
    phone: '0812-0000-0103',
    complaint: 'Gigi geraham bawah terasa ngilu saat minum dingin.',
  },
  {
    name: 'Rafi Pratama',
    age: 7,
    gender: 'Laki-laki',
    phone: '0812-0000-0104',
    complaint: 'Demam ringan dan batuk berdahak sejak semalam.',
  },
  {
    name: 'Hendra Gunawan',
    age: 56,
    gender: 'Laki-laki',
    phone: '0812-0000-0105',
    complaint: 'Kontrol rutin tekanan darah dan cek gula darah puasa.',
  },
  {
    name: 'Nadia Putri Utami',
    age: 24,
    gender: 'Perempuan',
    phone: '0812-0000-0106',
    complaint: 'Cek darah lengkap untuk keperluan administrasi kerja.',
  },
  {
    name: 'Bambang Sutrisno',
    age: 63,
    gender: 'Laki-laki',
    phone: '0812-0000-0107',
    complaint: 'Kadar asam urat tinggi dan nyeri sendi lutut kanan.',
  },
  {
    name: 'Rina Marlina',
    age: 35,
    gender: 'Perempuan',
    phone: '0812-0000-0108',
    complaint: 'Pembersihan karang gigi rutin setiap enam bulan.',
  },
];

function atDayOffset(baseDate, dayOffset, hour, minute = 0) {
  const date = new Date(baseDate);
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  return date;
}

export function buildSeedAppointments(patients, referenceDate = new Date()) {
  const patientId = (index) => patients[index]._id;

  return [
    // 7 hari terakhir (H-6 sampai H-1) — 7 jadwal
    {
      patient: patientId(1),
      service: 'Konsultasi Umum',
      doctor: 'dr. Raka Pratama',
      scheduledAt: atDayOffset(referenceDate, -6, 9, 0),
      status: 'selesai',
      notes: 'Resep obat lambung dan anjuran pola makan teratur.',
    },
    {
      patient: patientId(4),
      service: 'Penyakit Dalam',
      doctor: 'dr. Suryo Wibowo, Sp.PD',
      scheduledAt: atDayOffset(referenceDate, -5, 10, 30),
      status: 'selesai',
      notes: 'Tensi 135/85 mmHg, lanjut terapi antihipertensi dosis rendah.',
    },
    {
      patient: patientId(2),
      service: 'Gigi & Mulut',
      doctor: 'drg. Maya Lestari',
      scheduledAt: atDayOffset(referenceDate, -4, 14, 0),
      status: 'selesai',
      notes: 'Penambalan sementara gigi geraham kanan bawah.',
    },
    {
      patient: patientId(3),
      service: 'Anak',
      doctor: 'dr. Anisa Kusuma, Sp.A',
      scheduledAt: atDayOffset(referenceDate, -3, 11, 15),
      status: 'selesai',
      notes: 'Imunisasi lanjutan dan pemantauan berat badan anak.',
    },
    {
      patient: patientId(5),
      service: 'Laboratorium',
      doctor: 'Analis Dedi Setiawan, A.Md.AK',
      scheduledAt: atDayOffset(referenceDate, -2, 8, 30),
      status: 'selesai',
      notes: 'Pengambilan sampel darah lengkap dan urine rutin.',
    },
    {
      patient: patientId(0),
      service: 'Kandungan',
      doctor: 'dr. Larasati Wijaya, Sp.OG',
      scheduledAt: atDayOffset(referenceDate, -1, 15, 0),
      status: 'selesai',
      notes: 'USG rutin minggu ke-22, kondisi janin sehat.',
    },
    {
      patient: patientId(6),
      service: 'Konsultasi Umum',
      doctor: 'dr. Nadia Kurnia',
      scheduledAt: atDayOffset(referenceDate, -1, 16, 30),
      status: 'batal',
      notes: 'Pasien menjadwalkan ulang karena ada keperluan keluarga.',
    },

    // Hari ini (H0) — 4 jadwal dengan status beragam
    {
      patient: patientId(5),
      service: 'Laboratorium',
      doctor: 'Analis Fitri Handayani, S.Tr.AK',
      scheduledAt: atDayOffset(referenceDate, 0, 8, 30),
      status: 'selesai',
      notes: 'Pengambilan hasil laboratorium dan verifikasi dokter jaga.',
    },
    {
      patient: patientId(3),
      service: 'Anak',
      doctor: 'dr. Anisa Kusuma, Sp.A',
      scheduledAt: atDayOffset(referenceDate, 0, 10, 0),
      status: 'menunggu',
      notes: 'Evaluasi demam dan pemeriksaan tenggorokan.',
    },
    {
      patient: patientId(1),
      service: 'Konsultasi Umum',
      doctor: 'dr. Raka Pratama',
      scheduledAt: atDayOffset(referenceDate, 0, 13, 30),
      status: 'menunggu',
      notes: 'Kontrol ulang keluhan maag setelah 1 minggu pengobatan.',
    },
    {
      patient: patientId(7),
      service: 'Gigi & Mulut',
      doctor: 'drg. Bagus Santoso',
      scheduledAt: atDayOffset(referenceDate, 0, 15, 30),
      status: 'batal',
      notes: 'Konfirmasi pembatalan oleh pasien melalui telepon.',
    },

    // 3 hari ke depan (H+1 sampai H+3) — 3 jadwal mendatang
    {
      patient: patientId(4),
      service: 'Penyakit Dalam',
      doctor: 'dr. Suryo Wibowo, Sp.PD',
      scheduledAt: atDayOffset(referenceDate, 1, 9, 30),
      status: 'menunggu',
      notes: 'Membawa hasil cek gula darah puasa pagi.',
    },
    {
      patient: patientId(0),
      service: 'Kandungan',
      doctor: 'dr. Larasati Wijaya, Sp.OG',
      scheduledAt: atDayOffset(referenceDate, 2, 11, 0),
      status: 'menunggu',
      notes: 'Konsultasi nutrisi ibu hamil dan jadwal pemeriksaan berkala.',
    },
    {
      patient: patientId(6),
      service: 'Penyakit Dalam',
      doctor: 'dr. Arif Budiman, Sp.PD',
      scheduledAt: atDayOffset(referenceDate, 3, 10, 0),
      status: 'menunggu',
      notes: 'Evaluasi kadar asam urat dan penyesuaian obat nyeri sendi.',
    },
  ];
}

export async function seedCollections(PatientModel, AppointmentModel) {
  const deletedAppointmentsRes = await AppointmentModel.deleteMany({});
  const deletedPatientsRes = await PatientModel.deleteMany({});

  const insertedPatients = await PatientModel.insertMany(SEED_PATIENTS);
  const appointmentPayloads = buildSeedAppointments(insertedPatients);
  const insertedAppointments = await AppointmentModel.insertMany(appointmentPayloads);

  return {
    deletedAppointments: deletedAppointmentsRes?.deletedCount ?? 0,
    deletedPatients: deletedPatientsRes?.deletedCount ?? 0,
    insertedPatients,
    insertedAppointments,
  };
}

async function runCliSeed() {
  dotenv.config();
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error(
      'Gagal menjalankan seed: variabel MONGODB_URI belum diatur di file backend/.env.'
    );
    process.exit(1);
  }

  try {
    console.log('Menghubungkan ke MongoDB untuk proses seed Klinik Sindangwangi Medisha...');
    await mongoose.connect(mongoUri);

    const summary = await seedCollections(Patient, Appointment);
    console.log(
      `Data lama dibersihkan: ${summary.deletedPatients} pasien & ${summary.deletedAppointments} jadwal dihapus.`
    );
    console.log(
      `Seed berhasil: ${summary.insertedPatients.length} pasien dan ${summary.insertedAppointments.length} jadwal konsultasi telah ditambahkan.`
    );
  } catch (err) {
    console.error('Terjadi kesalahan saat menjalankan seed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  runCliSeed();
}
