import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import patientsRouter from './routes/patients.js';
import appointmentsRouter from './routes/appointments.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

app.use(
  cors(
    CORS_ORIGIN
      ? {
          origin: CORS_ORIGIN.split(',').map((item) => item.trim()),
        }
      : undefined
  )
);
app.use(express.json({ limit: '1mb' }));

// Health check endpoint
app.get('/api/health', (_req, res) => {
  const readyStateMap = {
    0: 'terputus',
    1: 'terhubung',
    2: 'menghubungkan',
    3: 'memutuskan',
  };

  res.status(200).json({
    status: 'ok',
    app: 'Klinik Sindangwangi Medisha API',
    database: readyStateMap[mongoose.connection.readyState] || 'tidak diketahui',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/patients', patientsRouter);
app.use('/api/appointments', appointmentsRouter);

// 404 handler untuk endpoint yang tidak terdaftar
app.use((_req, res) => {
  res.status(404).json({
    message: 'Endpoint API tidak ditemukan.',
  });
});

// Error handler terpusat dengan pesan bahasa Indonesia
app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      message: 'Format JSON pada permintaan tidak valid.',
    });
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({
      message: errors[0] || 'Data yang dikirim tidak valid.',
      errors,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      message: 'Format data atau ID tidak valid.',
    });
  }

  const statusCode = err.status || 500;
  const message =
    statusCode >= 500
      ? 'Terjadi kesalahan pada server. Silakan coba lagi.'
      : err.message || 'Permintaan tidak dapat diproses.';

  if (statusCode >= 500) {
    console.error('[Server Error]', err);
  }

  return res.status(statusCode).json({ message });
});

async function startServer() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error(
      'Gagal memulai server: variabel MONGODB_URI belum diatur di file .env.'
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('Berhasil terhubung ke MongoDB.');

    app.listen(PORT, () => {
      console.log(`Server Klinik Sindangwangi Medisha berjalan di http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Gagal terhubung ke MongoDB:', err.message);
    process.exit(1);
  }
}

startServer();
