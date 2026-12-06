import {
  Activity,
  Baby,
  FlaskConical,
  HeartHandshake,
  Smile,
  Stethoscope,
} from 'lucide-react';

const ICON_MAP = {
  'Konsultasi Umum': Stethoscope,
  'Gigi & Mulut': Smile,
  Kandungan: HeartHandshake,
  Anak: Baby,
  'Penyakit Dalam': Activity,
  Laboratorium: FlaskConical,
};

export default function ServiceIcon({ service, size = 18, className = '' }) {
  const Icon = ICON_MAP[service] || Stethoscope;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
