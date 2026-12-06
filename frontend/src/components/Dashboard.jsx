import {
  CalendarCheck2,
  CalendarClock,
  CalendarPlus,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Stethoscope,
  UserPlus,
  Users,
} from 'lucide-react';
import { CLINIC_INFO } from '../config/clinic.js';
import {
  formatDateTime,
  formatTime,
  getLast7DaysSeries,
  getServiceDistribution,
  getStatusMeta,
  isToday,
} from '../utils.js';
import { EmptyQueueIllustration } from './EmptyIllustrations.jsx';
import PatientAvatar from './PatientAvatar.jsx';
import ServiceIcon from './ServiceIcon.jsx';

export default function Dashboard({
  patients,
  appointments,
  loading,
  completingId,
  onMarkComplete,
  onNavigate,
  onOpenNewPatient,
  onOpenNewAppointment,
}) {
  const todayAppointments = appointments
    .filter((item) => isToday(item.scheduledAt))
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));

  const totalPatients = patients.length;
  const todayCount = todayAppointments.length;
  const todayWaitingCount = todayAppointments.filter(
    (item) => item.status === 'menunggu'
  ).length;
  const waitingCount = appointments.filter((item) => item.status === 'menunggu').length;
  const completedCount = appointments.filter((item) => item.status === 'selesai').length;

  const now = new Date();
  const upcomingThree = appointments
    .filter((item) => item.status === 'menunggu' && new Date(item.scheduledAt) >= now)
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
    .slice(0, 3);

  const series7Days = getLast7DaysSeries(appointments);
  const maxDayCount = Math.max(1, ...series7Days.map((d) => d.count));
  const serviceDist = getServiceDistribution(appointments);

  return (
    <div className="page-stack">
      {/* Banner sambutan utama */}
      <section className="hero-banner" aria-label="Ringkasan hari ini">
        <div className="hero-copy">
          <div className="hero-clinic-meta">
            <span className="hero-clinic-address" title={CLINIC_INFO.address}>
              <MapPin size={14} aria-hidden="true" />
              <span>{CLINIC_INFO.addressShort}</span>
            </span>
            <span className="hero-clinic-sep" aria-hidden="true">•</span>
            <a href={CLINIC_INFO.phoneHref} className="hero-clinic-phone">
              <Phone size={13} aria-hidden="true" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
          <p className="hero-eyebrow">Ringkasan Operasional Klinik</p>
          <h2 className="hero-title">
            {loading
              ? 'Memuat jadwal klinik hari ini...'
              : `Hari ini ada ${todayCount} jadwal, ${todayWaitingCount} menunggu`}
          </h2>
          <p className="hero-subtitle">
            Pantau antrean konsultasi, grafik kunjungan 7 hari terakhir, dan jadwal pasien terdekat.
          </p>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-on-dark"
            onClick={() => onOpenNewAppointment()}
          >
            <CalendarPlus size={18} aria-hidden="true" />
            <span>Buat jadwal</span>
          </button>
          <button
            type="button"
            className="btn btn-on-dark-outline"
            onClick={onOpenNewPatient}
          >
            <UserPlus size={18} aria-hidden="true" />
            <span>Tambah pasien</span>
          </button>
        </div>
      </section>

      {/* 4 Kartu Statistik Berikon */}
      <section className="stats-grid" aria-label="Statistik klinik">
        <article className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Total Pasien</span>
            <span className="stat-icon stat-icon-pine" aria-hidden="true">
              <Users size={19} />
            </span>
          </div>
          <span className="stat-value">{loading ? '—' : totalPatients}</span>
          <span className="stat-hint">Pasien terdaftar aktif</span>
        </article>

        <article className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Jadwal Hari Ini</span>
            <span className="stat-icon stat-icon-pine" aria-hidden="true">
              <CalendarCheck2 size={19} />
            </span>
          </div>
          <span className="stat-value">{loading ? '—' : todayCount}</span>
          <span className="stat-hint">Kunjungan terjadwal hari ini</span>
        </article>

        <article className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Menunggu</span>
            <span className="stat-icon stat-icon-amber" aria-hidden="true">
              <Clock size={19} />
            </span>
          </div>
          <span className="stat-value">{loading ? '—' : waitingCount}</span>
          <span className="stat-hint">Total antrean belum selesai</span>
        </article>

        <article className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Selesai</span>
            <span className="stat-icon stat-icon-green" aria-hidden="true">
              <CheckCircle2 size={19} />
            </span>
          </div>
          <span className="stat-value">{loading ? '—' : completedCount}</span>
          <span className="stat-hint">Konsultasi telah tuntas</span>
        </article>
      </section>

      {/* Grafik 7 Hari Terakhir & Distribusi Layanan */}
      <div className="dashboard-split-grid">
        <section className="section-panel" aria-labelledby="visits-chart-heading">
          <div className="section-header">
            <div>
              <h3 id="visits-chart-heading" className="section-title">
                Kunjungan 7 Hari Terakhir
              </h3>
              <p className="section-subtitle">
                Jumlah jadwal konsultasi per hari dalam seminggu terakhir.
              </p>
            </div>
          </div>

          <div className="bar-chart-wrap">
            <svg
              viewBox="0 0 380 170"
              className="bar-chart-svg"
              role="img"
              aria-label="Grafik batang kunjungan 7 hari terakhir"
            >
              <line x1="12" y1="130" x2="368" y2="130" stroke="#D5E0DA" strokeWidth="1.5" />
              {series7Days.map((day, idx) => {
                const slotWidth = 50;
                const barWidth = 28;
                const x = 18 + idx * slotWidth;
                const maxBarHeight = 90;
                const height =
                  day.count > 0
                    ? Math.max(10, Math.round((day.count / maxDayCount) * maxBarHeight))
                    : 4;
                const y = 130 - height;
                const fill = day.isToday
                  ? '#0F5C4D'
                  : day.count > 0
                    ? '#5FA392'
                    : '#DCE6E1';

                return (
                  <g key={day.key}>
                    <text
                      x={x + barWidth / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fill="#14211D"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      {day.count}
                    </text>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={height}
                      rx="7"
                      fill={fill}
                    />
                    <text
                      x={x + barWidth / 2}
                      y="148"
                      textAnchor="middle"
                      fill={day.isToday ? '#0F5C4D' : '#4B5E57'}
                      fontSize="10.5"
                      fontWeight={day.isToday ? '700' : '500'}
                      fontFamily="Figtree, sans-serif"
                    >
                      {day.isToday ? 'Hari ini' : day.shortLabel}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y="162"
                      textAnchor="middle"
                      fill="#6C7F78"
                      fontSize="9.5"
                      fontFamily="Figtree, sans-serif"
                    >
                      {day.dayNum}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        <section className="section-panel" aria-labelledby="service-dist-heading">
          <div className="section-header">
            <div>
              <h3 id="service-dist-heading" className="section-title">
                Distribusi Layanan
              </h3>
              <p className="section-subtitle">
                Proporsi kunjungan berdasarkan poli layanan klinik.
              </p>
            </div>
          </div>

          <div className="dist-list">
            {serviceDist.map((item) => (
              <div key={item.service} className="dist-row">
                <div className="dist-meta">
                  <span className="dist-name">
                    <ServiceIcon service={item.service} size={15} className="text-pine" />
                    <span>{item.service}</span>
                  </span>
                  <span className="dist-count">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>
                <div className="dist-track" aria-hidden="true">
                  <div
                    className="dist-fill"
                    style={{
                      width: `${item.count > 0 ? Math.max(6, item.percentage) : 0}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Antrean Hari Ini (Timeline Vertikal) & Jadwal Berikutnya (3 terdekat) */}
      <div className="dashboard-split-grid">
        <section className="section-panel" aria-labelledby="today-queue-heading">
          <div className="section-header">
            <div>
              <h3 id="today-queue-heading" className="section-title">
                Antrean Hari Ini
              </h3>
              <p className="section-subtitle">
                Urutan konsultasi hari ini dari jam paling awal.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('jadwal')}
            >
              Kelola jadwal
            </button>
          </div>

          {loading ? (
            <div className="skeleton-grid" aria-busy="true">
              <div className="skeleton-card" />
              <div className="skeleton-card" />
            </div>
          ) : todayAppointments.length === 0 ? (
            <div className="empty-state">
              <EmptyQueueIllustration />
              <h4 className="empty-state-title">Belum ada antrean hari ini</h4>
              <p className="empty-state-desc">
                {patients.length === 0
                  ? 'Daftarkan pasien pertama terlebih dahulu sebelum menjadwalkan konsultasi hari ini.'
                  : 'Belum ada konsultasi untuk tanggal hari ini. Buat jadwal baru untuk memulai antrean.'}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  patients.length === 0 ? onOpenNewPatient() : onOpenNewAppointment()
                }
              >
                {patients.length === 0 ? 'Tambah pasien pertama' : 'Buat jadwal hari ini'}
              </button>
            </div>
          ) : (
            <div className="timeline-list">
              {todayAppointments.map((item, index) => {
                const statusMeta = getStatusMeta(item.status);
                const patientName = item.patient?.name || 'Pasien tidak tersedia';
                const queueCode = `#${String(index + 1).padStart(2, '0')}`;
                const isBusy = completingId === item._id;
                const isLast = index === todayAppointments.length - 1;

                return (
                  <article key={item._id} className="timeline-item">
                    <div className="timeline-rail" aria-hidden="true">
                      <span className={`timeline-dot ${statusMeta.className}`} />
                      {!isLast && <span className="timeline-line" />}
                    </div>

                    <div className="timeline-card">
                      <div className="timeline-top">
                        <div className="timeline-badges">
                          <span className="queue-number">{queueCode}</span>
                          <span className="queue-time">{formatTime(item.scheduledAt)}</span>
                        </div>
                        <span className={`badge ${statusMeta.className}`}>
                          {statusMeta.label}
                        </span>
                      </div>

                      <div className="timeline-patient-row">
                        <PatientAvatar name={patientName} size="sm" />
                        <div className="timeline-patient-info">
                          <div className="timeline-patient-name">{patientName}</div>
                          <div className="timeline-meta">
                            <ServiceIcon service={item.service} size={14} />
                            <span>{item.service}</span>
                            <span>•</span>
                            <Stethoscope size={14} aria-hidden="true" />
                            <span>{item.doctor}</span>
                          </div>
                        </div>
                      </div>

                      {item.status === 'menunggu' && (
                        <div className="timeline-actions">
                          <button
                            type="button"
                            className="btn btn-complete btn-sm"
                            disabled={isBusy}
                            onClick={() => onMarkComplete(item._id)}
                          >
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span>{isBusy ? 'Menyimpan...' : 'Tandai selesai'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="section-panel" aria-labelledby="upcoming-heading">
          <div className="section-header">
            <div>
              <h3 id="upcoming-heading" className="section-title">
                Jadwal Berikutnya
              </h3>
              <p className="section-subtitle">
                Tiga jadwal konsultasi aktif terdekat yang akan datang.
              </p>
            </div>
            <CalendarClock size={20} className="text-pine" aria-hidden="true" />
          </div>

          {loading ? (
            <div className="skeleton-grid" aria-busy="true">
              <div className="skeleton-card" />
            </div>
          ) : upcomingThree.length === 0 ? (
            <div className="empty-state">
              <h4 className="empty-state-title">Tidak ada jadwal mendatang</h4>
              <p className="empty-state-desc">
                Semua antrean yang akan datang sudah selesai atau belum ada jadwal baru yang dibuat.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onOpenNewAppointment()}
              >
                Jadwalkan konsultasi
              </button>
            </div>
          ) : (
            <div className="upcoming-list">
              {upcomingThree.map((item) => {
                const patientName = item.patient?.name || 'Pasien tidak tersedia';
                return (
                  <article key={item._id} className="upcoming-item">
                    <PatientAvatar name={patientName} size="md" />
                    <div className="upcoming-info">
                      <div className="upcoming-name">{patientName}</div>
                      <div className="upcoming-meta">
                        {item.service} • {item.doctor}
                      </div>
                      <div className="upcoming-meta">
                        {formatDateTime(item.scheduledAt)}
                      </div>
                    </div>
                    <span className="badge status-menunggu">Menunggu</span>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
