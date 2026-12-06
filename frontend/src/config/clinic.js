const CLINIC_ADDRESS =
  'Jl. Raya Rajagaluh, Kramat Blok Desalama, Ujungberung, Kec. Sindangwangi, Kabupaten Majalengka, Jawa Barat 45474';

export const CLINIC_INFO = {
  name: 'Klinik Sindangwangi Medisha',
  shortName: 'Sindangwangi Medisha',
  tagline: 'Pelayanan Kesehatan Keluarga Terpadu & Terjadwal',
  description:
    'Klinik Sindangwangi Medisha menyediakan layanan kesehatan tingkat pertama yang ramah keluarga dengan sistem antrean terjadwal, pencatatan pasien terstruktur, dan koordinasi dokter lintas poli.',
  address: CLINIC_ADDRESS,
  addressShort: 'Jl. Raya Rajagaluh, Sindangwangi, Majalengka',
  phone: '0813-2132-3783',
  phoneHref: 'tel:+6281321323783',
  whatsappHref: 'https://wa.me/6281321323783',
  mapsLink: 'https://share.google/27zRCioLe6rbHtCSt',
  mapsEmbedSrc:
    'https://www.google.com/maps?q=' + encodeURIComponent(CLINIC_ADDRESS) + '&output=embed',
  hoursNote:
    'Jadwal jam praktik di bawah bersifat placeholder dan dapat disesuaikan kapan saja di src/config/clinic.js.',
  operatingHours: [
    { day: 'Senin – Jumat', time: '08.00 – 20.00 WIB (Placeholder)', note: 'Jam praktik contoh — sesuaikan dengan jadwal resmi klinik' },
    { day: 'Sabtu', time: '08.00 – 16.00 WIB (Placeholder)', note: 'Jam praktik contoh — sesuaikan dengan jadwal resmi klinik' },
    { day: 'Minggu & Hari Libur', time: '09.00 – 13.00 WIB (Placeholder)', note: 'Jam praktik contoh — sesuaikan dengan jadwal resmi klinik' },
  ],
  highlights: [
    'Pendaftaran pasien terpusat dan pencarian riwayat kunjungan cepat.',
    'Enam layanan poli dan pemeriksaan penunjang dalam satu atap.',
    'Pemantauan antrean harian terurut berdasarkan jam konsultasi.',
  ],
};

export const SERVICES_CATALOG = [
  {
    name: 'Konsultasi Umum',
    code: 'POLI-UMUM',
    description:
      'Pemeriksaan kesehatan menyeluruh untuk keluhan akut, surat keterangan sehat, dan penanganan awal sebelum rujukan.',
    hours: 'Senin – Minggu, 08.00 – 20.00 WIB',
    accent: '#0F5C4D',
    doctors: [
      { name: 'dr. Raka Pratama', role: 'Dokter Umum', schedule: 'Senin – Kamis (08.00 – 15.00)' },
      { name: 'dr. Nadia Kurnia', role: 'Dokter Umum', schedule: 'Jumat – Minggu (13.00 – 20.00)' },
    ],
  },
  {
    name: 'Gigi & Mulut',
    code: 'POLI-GIGI',
    description:
      'Perawatan kesehatan gigi dan gusi meliputi pembersihan karang gigi, penambalan, pencabutan sederhana, dan konsultasi ortodonti.',
    hours: 'Senin – Sabtu, 09.00 – 18.00 WIB',
    accent: '#157A67',
    doctors: [
      { name: 'drg. Maya Lestari', role: 'Dokter Gigi', schedule: 'Senin, Rabu, Jumat (09.00 – 15.00)' },
      { name: 'drg. Bagus Santoso', role: 'Dokter Gigi', schedule: 'Selasa, Kamis, Sabtu (12.00 – 18.00)' },
    ],
  },
  {
    name: 'Kandungan',
    code: 'POLI-OBGYN',
    description:
      'Pemeriksaan kehamilan berkala, pemantauan USG, konsultasi perencanaan keluarga, dan kesehatan reproduksi wanita.',
    hours: 'Senin – Sabtu, 10.00 – 17.00 WIB',
    accent: '#2B7A5B',
    doctors: [
      { name: 'dr. Larasati Wijaya, Sp.OG', role: 'Spesialis Kebidanan & Kandungan', schedule: 'Senin, Rabu, Sabtu (10.00 – 16.00)' },
      { name: 'dr. Farhan Hakim, Sp.OG', role: 'Spesialis Kebidanan & Kandungan', schedule: 'Selasa & Kamis (13.00 – 17.00)' },
    ],
  },
  {
    name: 'Anak',
    code: 'POLI-ANAK',
    description:
      'Pemantauan tumbuh kembang, imunisasi rutin, serta penanganan demam, batuk, alergi, dan infeksi pada bayi hingga remaja.',
    hours: 'Senin – Sabtu, 08.30 – 16.30 WIB',
    accent: '#1E6F5C',
    doctors: [
      { name: 'dr. Anisa Kusuma, Sp.A', role: 'Spesialis Anak', schedule: 'Senin – Jumat (08.30 – 14.00)' },
      { name: 'dr. Dimas Anggara, Sp.A', role: 'Spesialis Anak', schedule: 'Rabu & Sabtu (11.00 – 16.30)' },
    ],
  },
  {
    name: 'Penyakit Dalam',
    code: 'POLI-PD',
    description:
      'Evaluasi dan pengelolaan jangka panjang hipertensi, diabetes melitus, gangguan pencernaan, kolesterol, dan asam urat.',
    hours: 'Senin – Sabtu, 09.00 – 17.00 WIB',
    accent: '#0B473B',
    doctors: [
      { name: 'dr. Suryo Wibowo, Sp.PD', role: 'Spesialis Penyakit Dalam', schedule: 'Senin, Selasa, Jumat (09.00 – 14.00)' },
      { name: 'dr. Arif Budiman, Sp.PD', role: 'Spesialis Penyakit Dalam', schedule: 'Rabu, Kamis, Sabtu (12.00 – 17.00)' },
    ],
  },
  {
    name: 'Laboratorium',
    code: 'UNIT-LAB',
    description:
      'Pemeriksaan darah lengkap, profil lipid, gula darah puasa, fungsi hati/ginjal, serta pemeriksaan urine cepat dan akurat.',
    hours: 'Senin – Sabtu, 07.30 – 15.00 WIB',
    accent: '#3B6E5C',
    doctors: [
      { name: 'Analis Dedi Setiawan, A.Md.AK', role: 'Analis Kesehatan', schedule: 'Senin – Kamis (07.30 – 13.30)' },
      { name: 'Analis Fitri Handayani, S.Tr.AK', role: 'Analis Kesehatan', schedule: 'Jumat & Sabtu (07.30 – 15.00)' },
    ],
  },
];
