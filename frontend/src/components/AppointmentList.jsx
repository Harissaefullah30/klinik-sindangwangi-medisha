import {
  Ban,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  STATUS_OPTIONS,
  formatDateGroupLabel,
  formatTime,
  getLocalDateKey,
  getStatusMeta,
} from '../utils.js';
import { EmptyAppointmentsIllustration } from './EmptyIllustrations.jsx';
import PatientAvatar from './PatientAvatar.jsx';
import ServiceIcon from './ServiceIcon.jsx';

const FILTER_TABS = [
  { value: 'semua', label: 'Semua' },
  ...STATUS_OPTIONS,
];

export default function AppointmentList({
  appointments,
  loading,
  statusFilter,
  updatingId,
  onFilterChange,
  onAddNew,
  onQuickStatus,
  onEdit,
  onRequestDelete,
}) {
  const counts = {
    semua: appointments.length,
    menunggu: appointments.filter((item) => item.status === 'menunggu').length,
    selesai: appointments.filter((item) => item.status === 'selesai').length,
    batal: appointments.filter((item) => item.status === 'batal').length,
  };

  const filteredAppointments =
    statusFilter === 'semua'
      ? appointments
      : appointments.filter((item) => item.status === statusFilter);

  // Kelompokkan jadwal per tanggal lokal (urutan tetap sesuai scheduledAt)
  const grouped = [];
  const groupIndexMap = new Map();
  for (const item of filteredAppointments) {
    const key = getLocalDateKey(item.scheduledAt);
    if (!groupIndexMap.has(key)) {
      groupIndexMap.set(key, grouped.length);
      grouped.push({
        dateKey: key,
        label: formatDateGroupLabel(key),
        items: [],
      });
    }
    grouped[groupIndexMap.get(key)].items.push(item);
  }

  return (
    <div className="page-stack">
      <div className="list-toolbar">
        <div className="toolbar-top">
          <div>
            <h2 className="section-title">Jadwal Konsultasi</h2>
            <p className="section-subtitle">
              Menampilkan {filteredAppointments.length} jadwal yang dikelompokkan berdasarkan tanggal.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={onAddNew}>
            <CalendarPlus size={18} aria-hidden="true" />
            <span>Buat jadwal</span>
          </button>
        </div>

        <div className="filter-chips" role="group" aria-label="Filter status jadwal">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`filter-chip${statusFilter === tab.value ? ' is-active' : ''}`}
              aria-pressed={statusFilter === tab.value}
              onClick={() => onFilterChange(tab.value)}
            >
              <span>{tab.label}</span>
              <span>({counts[tab.value] ?? 0})</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="skeleton-grid" aria-busy="true" aria-label="Memuat jadwal konsultasi">
          <div className="skeleton-card" />
          <div className="skeleton-card" />
          <div className="skeleton-card" />
        </div>
      ) : appointments.length === 0 ? (
        <div className="empty-state">
          <EmptyAppointmentsIllustration />
          <h3 className="empty-state-title">Belum ada jadwal konsultasi</h3>
          <p className="empty-state-desc">
            Buat jadwal pertama untuk mengatur sesi pemeriksaan pasien bersama dokter Klinik Sindangwangi Medisha.
          </p>
          <button type="button" className="btn btn-primary" onClick={onAddNew}>
            <CalendarPlus size={18} aria-hidden="true" />
            <span>Buat jadwal pertama</span>
          </button>
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="empty-state">
          <EmptyAppointmentsIllustration />
          <h3 className="empty-state-title">
            Tidak ada jadwal berstatus &ldquo;{getStatusMeta(statusFilter).label}&rdquo;
          </h3>
          <p className="empty-state-desc">
            Pilih filter Semua untuk melihat seluruh jadwal konsultasi yang tersimpan.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onFilterChange('semua')}
          >
            Tampilkan semua jadwal
          </button>
        </div>
      ) : (
        <div className="date-groups-stack">
          {grouped.map((group) => (
            <section key={group.dateKey || group.label} aria-label={group.label}>
              <div className="date-group-header">
                <h3 className="date-group-title">{group.label}</h3>
                <span className="badge badge-pine">{group.items.length} jadwal</span>
              </div>

              <div className="cards-grid">
                {group.items.map((appointment) => {
                  const statusMeta = getStatusMeta(appointment.status);
                  const isBusy = updatingId === appointment._id;
                  const patientName = appointment.patient?.name || 'Pasien tidak tersedia';
                  const patientPhone = appointment.patient?.phone || '-';

                  return (
                    <article key={appointment._id} className="data-card">
                      <div className="card-header-flex">
                        <div className="card-person">
                          <PatientAvatar name={patientName} size="md" />
                          <div style={{ minWidth: 0 }}>
                            <h4 className="card-title">{patientName}</h4>
                            <p className="card-subtitle">{patientPhone}</p>
                          </div>
                        </div>
                        <span className={`badge ${statusMeta.className}`}>
                          {statusMeta.label}
                        </span>
                      </div>

                      <div className="card-details">
                        <div className="detail-row">
                          <span className="detail-label">Layanan</span>
                          <span className="detail-value">
                            <ServiceIcon service={appointment.service} size={15} className="text-pine" />
                            <span>{appointment.service}</span>
                          </span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Dokter</span>
                          <span className="detail-value">{appointment.doctor}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Jam</span>
                          <span className="detail-value">
                            <Clock size={14} className="text-pine" aria-hidden="true" />
                            <span>{formatTime(appointment.scheduledAt)} WIB</span>
                          </span>
                        </div>

                        {appointment.notes && (
                          <div className="note-box">
                            <strong>Catatan:</strong> {appointment.notes}
                          </div>
                        )}
                      </div>

                      <div className="card-actions">
                        {appointment.status === 'menunggu' && (
                          <>
                            <button
                              type="button"
                              className="btn btn-complete btn-sm"
                              disabled={isBusy}
                              onClick={() => onQuickStatus(appointment._id, 'selesai')}
                            >
                              <CheckCircle2 size={15} aria-hidden="true" />
                              <span>{isBusy ? 'Menyimpan...' : 'Tandai selesai'}</span>
                            </button>
                            <button
                              type="button"
                              className="btn btn-cancel-soft btn-sm"
                              disabled={isBusy}
                              onClick={() => onQuickStatus(appointment._id, 'batal')}
                            >
                              <Ban size={15} aria-hidden="true" />
                              <span>Batalkan</span>
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onEdit(appointment)}
                        >
                          <Pencil size={15} aria-hidden="true" />
                          <span>Ubah</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-outline btn-sm"
                          onClick={() => onRequestDelete(appointment)}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
