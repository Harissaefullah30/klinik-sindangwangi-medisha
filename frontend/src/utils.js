export const GENDER_OPTIONS = ['Laki-laki', 'Perempuan'];

export const SERVICE_OPTIONS = [
  'Konsultasi Umum',
  'Gigi & Mulut',
  'Kandungan',
  'Anak',
  'Penyakit Dalam',
  'Laboratorium',
];

export const STATUS_OPTIONS = [
  { value: 'menunggu', label: 'Menunggu' },
  { value: 'selesai', label: 'Selesai' },
  { value: 'batal', label: 'Batal' },
];

const AVATAR_TONES = [
  { bg: '#E1EFEA', text: '#0F5C4D', border: '#B9DAD0' },
  { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  { bg: '#DCFCE7', text: '#166534', border: '#86EFAC' },
  { bg: '#E6F4EA', text: '#1E5E3E', border: '#B7DFC5' },
  { bg: '#FCE7F3', text: '#831843', border: '#F9A8D4' },
  { bg: '#EDE9FE', text: '#5B21B6', border: '#C4B5FD' },
];

const SERVICE_BAR_COLORS = {
  'Konsultasi Umum': '#0F5C4D',
  'Gigi & Mulut': '#157A67',
  Kandungan: '#2D8A68',
  Anak: '#D97706',
  'Penyakit Dalam': '#0B473B',
  Laboratorium: '#4E7A6A',
};

export function getStatusMeta(status) {
  switch (status) {
    case 'selesai':
      return { value: 'selesai', label: 'Selesai', className: 'status-selesai' };
    case 'batal':
      return { value: 'batal', label: 'Batal', className: 'status-batal' };
    case 'menunggu':
    default:
      return { value: 'menunggu', label: 'Menunggu', className: 'status-menunggu' };
  }
}

export function getIndonesianGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi';
  if (hour >= 11 && hour < 15) return 'Selamat Siang';
  if (hour >= 15 && hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export function formatLiveClock(date = new Date()) {
  const time = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
  return `${time} WIB`;
}

export function formatTodayLong(date = new Date()) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatTime(isoString) {
  if (!isoString) return '--:--';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '--:--';
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function pad2(num) {
  return String(num).padStart(2, '0');
}

export function getLocalDateKey(dateInput) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function isToday(isoString) {
  if (!isoString) return false;
  return getLocalDateKey(isoString) === getLocalDateKey(new Date());
}

export function formatDateGroupLabel(dateKey) {
  if (!dateKey) return 'Tanggal tidak diketahui';
  const now = new Date();
  const todayKey = getLocalDateKey(now);

  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowKey = getLocalDateKey(tomorrow);

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getLocalDateKey(yesterday);

  const [y, m, d] = dateKey.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const formatted = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(target);

  if (dateKey === todayKey) return `Hari ini — ${formatted}`;
  if (dateKey === tomorrowKey) return `Besok — ${formatted}`;
  if (dateKey === yesterdayKey) return `Kemarin — ${formatted}`;
  return formatted;
}

export function toDateTimeLocalValue(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

export function getDefaultDateTimeLocal() {
  const date = new Date();
  date.setMinutes(0, 0, 0);
  date.setHours(date.getHours() + 1);
  return toDateTimeLocalValue(date.toISOString());
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function getAvatarTone(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

export function getLast7DaysSeries(appointments = []) {
  const countsByKey = new Map();
  for (const item of appointments) {
    const key = getLocalDateKey(item.scheduledAt);
    if (key) {
      countsByKey.set(key, (countsByKey.get(key) || 0) + 1);
    }
  }

  const series = [];
  const today = new Date();
  for (let offset = -6; offset <= 0; offset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);
    const key = getLocalDateKey(date);
    const shortLabel = new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(date);
    series.push({
      key,
      shortLabel,
      dayNum: date.getDate(),
      count: countsByKey.get(key) || 0,
      isToday: offset === 0,
    });
  }
  return series;
}

export function getServiceDistribution(appointments = []) {
  const total = appointments.length;
  const counts = new Map();
  for (const service of SERVICE_OPTIONS) {
    counts.set(service, 0);
  }
  for (const item of appointments) {
    if (item.service) {
      counts.set(item.service, (counts.get(item.service) || 0) + 1);
    }
  }

  return SERVICE_OPTIONS.map((service) => {
    const count = counts.get(service) || 0;
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
    return {
      service,
      count,
      percentage,
      color: SERVICE_BAR_COLORS[service] || '#0F5C4D',
    };
  }).sort((a, b) => b.count - a.count);
}
