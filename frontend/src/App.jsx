import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  CalendarDays,
  Clock,
  LayoutDashboard,
  MapPin,
  Phone,
  RefreshCw,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import {
  createAppointment,
  createPatient,
  deleteAppointment,
  deletePatient,
  getAppointments,
  getPatients,
  updateAppointment,
  updatePatient,
} from './api.js';
import AppointmentForm from './components/AppointmentForm.jsx';
import AppointmentList from './components/AppointmentList.jsx';
import ClinicLogo from './components/ClinicLogo.jsx';
import ClinicProfile from './components/ClinicProfile.jsx';
import Dashboard from './components/Dashboard.jsx';
import PatientForm from './components/PatientForm.jsx';
import PatientList from './components/PatientList.jsx';
import ServicesDoctors from './components/ServicesDoctors.jsx';
import { CLINIC_INFO } from './config/clinic.js';
import { formatDateTime, formatLiveClock, formatTodayLong, getIndonesianGreeting } from './utils.js';

const NAV_ITEMS = [
  { id: 'ringkasan', label: 'Ringkasan', mobileLabel: 'Ringkasan', icon: LayoutDashboard },
  { id: 'pasien', label: 'Pasien', mobileLabel: 'Pasien', icon: Users },
  { id: 'jadwal', label: 'Jadwal', mobileLabel: 'Jadwal', icon: CalendarDays },
  { id: 'layanan', label: 'Layanan & Dokter', mobileLabel: 'Layanan', icon: Stethoscope },
  { id: 'profil', label: 'Profil Klinik', mobileLabel: 'Profil', icon: Building2 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan');
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState('');
  const [now, setNow] = useState(() => new Date());

  // Filter & Sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState('semua');
  const [sortBy, setSortBy] = useState('terbaru');
  const [statusFilter, setStatusFilter] = useState('semua');

  // Slide-over Drawer state
  const [patientDrawerOpen, setPatientDrawerOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);

  const [appointmentDrawerOpen, setAppointmentDrawerOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [defaultService, setDefaultService] = useState('');

  // Mutation states
  const [submittingPatient, setSubmittingPatient] = useState(false);
  const [submittingAppointment, setSubmittingAppointment] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState('');
  const [deleting, setDeleting] = useState(false);

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setConnectionError('');
    try {
      const [patientData, appointmentData] = await Promise.all([
        getPatients(),
        getAppointments(),
      ]);
      setPatients(Array.isArray(patientData) ? patientData : []);
      setAppointments(Array.isArray(appointmentData) ? appointmentData : []);
    } catch (err) {
      setConnectionError(
        err.message || 'Gagal memuat data klinik dari server.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const visitCounts = useMemo(() => {
    const counts = {};
    for (const appt of appointments) {
      const patientId =
        typeof appt.patient === 'object' ? appt.patient?._id : appt.patient;
      if (patientId) {
        counts[patientId] = (counts[patientId] || 0) + 1;
      }
    }
    return counts;
  }, [appointments]);

  function handleNavigate(tabId) {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openNewPatientDrawer() {
    setEditingPatient(null);
    setPatientDrawerOpen(true);
  }

  function openEditPatientDrawer(patient) {
    setEditingPatient(patient);
    setPatientDrawerOpen(true);
  }

  function openNewAppointmentDrawer(presetService = '') {
    setEditingAppointment(null);
    setDefaultService(presetService || '');
    setAppointmentDrawerOpen(true);
  }

  function openEditAppointmentDrawer(appointment) {
    setEditingAppointment(appointment);
    setDefaultService('');
    setAppointmentDrawerOpen(true);
  }

  async function handleSavePatient(payload) {
    setSubmittingPatient(true);
    try {
      if (editingPatient) {
        const updated = await updatePatient(editingPatient._id, payload);
        setPatients((prev) =>
          prev.map((item) => (item._id === updated._id ? updated : item))
        );
        setAppointments((prev) =>
          prev.map((item) => {
            const linkedId =
              typeof item.patient === 'object' ? item.patient?._id : item.patient;
            if (linkedId === updated._id) {
              return {
                ...item,
                patient: { _id: updated._id, name: updated.name, phone: updated.phone },
              };
            }
            return item;
          })
        );
        setEditingPatient(null);
        showToast(`Data pasien "${updated.name}" berhasil diperbarui.`);
      } else {
        const created = await createPatient(payload);
        setPatients((prev) => [created, ...prev]);
        showToast(`Pasien "${created.name}" berhasil didaftarkan.`);
      }
      setConnectionError('');
      return true;
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data pasien.', 'error');
      return false;
    } finally {
      setSubmittingPatient(false);
    }
  }

  async function handleSaveAppointment(payload) {
    setSubmittingAppointment(true);
    try {
      if (editingAppointment) {
        const updated = await updateAppointment(editingAppointment._id, payload);
        setAppointments((prev) =>
          prev
            .map((item) => (item._id === updated._id ? updated : item))
            .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
        );
        setEditingAppointment(null);
        showToast('Jadwal konsultasi berhasil diperbarui.');
      } else {
        const created = await createAppointment(payload);
        setAppointments((prev) =>
          [...prev, created].sort(
            (a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt)
          )
        );
        showToast('Jadwal konsultasi baru berhasil dibuat.');
      }
      setConnectionError('');
      return true;
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan jadwal konsultasi.', 'error');
      return false;
    } finally {
      setSubmittingAppointment(false);
    }
  }

  async function handleQuickStatus(appointmentId, nextStatus) {
    setUpdatingStatusId(appointmentId);
    try {
      const updated = await updateAppointment(appointmentId, { status: nextStatus });
      setAppointments((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      if (editingAppointment?._id === updated._id) {
        setEditingAppointment(updated);
      }
      showToast(
        nextStatus === 'selesai'
          ? 'Status konsultasi ditandai selesai.'
          : 'Jadwal konsultasi dibatalkan.'
      );
    } catch (err) {
      showToast(err.message || 'Gagal memperbarui status konsultasi.', 'error');
    } finally {
      setUpdatingStatusId('');
    }
  }

  async function handleConfirmDelete() {
    if (!confirmTarget) return;
    setDeleting(true);
    try {
      if (confirmTarget.type === 'patient') {
        const target = confirmTarget.item;
        const result = await deletePatient(target._id);
        setPatients((prev) => prev.filter((item) => item._id !== target._id));
        setAppointments((prev) =>
          prev.filter((item) => {
            const linkedId =
              typeof item.patient === 'object' ? item.patient?._id : item.patient;
            return linkedId !== target._id;
          })
        );
        if (editingPatient?._id === target._id) {
          setEditingPatient(null);
          setPatientDrawerOpen(false);
        }
        showToast(
          result?.message || `Pasien "${target.name}" berhasil dihapus.`
        );
      } else if (confirmTarget.type === 'appointment') {
        const target = confirmTarget.item;
        await deleteAppointment(target._id);
        setAppointments((prev) => prev.filter((item) => item._id !== target._id));
        if (editingAppointment?._id === target._id) {
          setEditingAppointment(null);
          setAppointmentDrawerOpen(false);
        }
        showToast('Jadwal konsultasi berhasil dihapus.');
      }
      setConfirmTarget(null);
    } catch (err) {
      showToast(err.message || 'Gagal menghapus data.', 'error');
    } finally {
      setDeleting(false);
    }
  }

  function getNavCount(id) {
    if (id === 'pasien') return patients.length;
    if (id === 'jadwal') return appointments.length;
    return null;
  }

  return (
    <div className="app-layout">
      {/* Desktop Fixed Sidebar */}
      <aside className="desktop-sidebar" aria-label="Menu navigasi utama">
        <ClinicLogo />

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const count = getNavCount(item.id);
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavigate(item.id)}
              >
                <span className="sidebar-link-main">
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {count !== null && <span className="sidebar-badge">{count}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <strong>{CLINIC_INFO.shortName}</strong>
          <span className="sidebar-footer-line">
            <MapPin size={14} aria-hidden="true" />
            <span>{CLINIC_INFO.addressShort}</span>
          </span>
          <a href={CLINIC_INFO.phoneHref} className="sidebar-footer-link">
            <Phone size={14} aria-hidden="true" />
            <span>{CLINIC_INFO.phone}</span>
          </a>
        </div>
      </aside>

      {/* Main Column */}
      <div className="workspace-column">
        <header className="app-header">
          <div className="app-header-inner">
            <div className="header-mobile-brand">
              <ClinicLogo compact showTagline={false} />
            </div>

            <div className="header-greeting-desktop">
              <h1 className="greeting-title">
                {getIndonesianGreeting(now)}, Tim {CLINIC_INFO.name}
              </h1>
              <p className="greeting-sub">{formatTodayLong(now)}</p>
            </div>

            <div className="header-meta-right">
              <span className="header-date-chip">{formatTodayLong(now)}</span>
              <span className="header-clock-pill" aria-label="Jam saat ini">
                <Clock size={14} aria-hidden="true" />
                <span>{formatLiveClock(now)}</span>
              </span>
            </div>
          </div>
        </header>

        <div className="toast-container" aria-live="polite" aria-atomic="true">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              role="status"
              className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                className="toast-close"
                aria-label="Tutup notifikasi"
                onClick={() => dismissToast(toast.id)}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <main className="main-content">
          {connectionError && (
            <div className="connection-banner" role="alert">
              <div className="connection-banner-text">
                <strong>Koneksi server bermasalah</strong>
                <span>{connectionError}</span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={loadAllData}
              >
                <RefreshCw size={15} aria-hidden="true" />
                <span>Coba lagi</span>
              </button>
            </div>
          )}

          {activeTab === 'ringkasan' && (
            <Dashboard
              patients={patients}
              appointments={appointments}
              loading={loading}
              completingId={updatingStatusId}
              onMarkComplete={(id) => handleQuickStatus(id, 'selesai')}
              onNavigate={handleNavigate}
              onOpenNewPatient={openNewPatientDrawer}
              onOpenNewAppointment={openNewAppointmentDrawer}
            />
          )}

          {activeTab === 'pasien' && (
            <PatientList
              patients={patients}
              visitCounts={visitCounts}
              loading={loading}
              searchQuery={searchQuery}
              genderFilter={genderFilter}
              sortBy={sortBy}
              onSearchChange={setSearchQuery}
              onGenderFilterChange={setGenderFilter}
              onSortChange={setSortBy}
              onAddNew={openNewPatientDrawer}
              onEdit={openEditPatientDrawer}
              onRequestDelete={(patient) =>
                setConfirmTarget({ type: 'patient', item: patient })
              }
            />
          )}

          {activeTab === 'jadwal' && (
            <AppointmentList
              appointments={appointments}
              loading={loading}
              statusFilter={statusFilter}
              updatingId={updatingStatusId}
              onFilterChange={setStatusFilter}
              onAddNew={() => openNewAppointmentDrawer()}
              onQuickStatus={handleQuickStatus}
              onEdit={openEditAppointmentDrawer}
              onRequestDelete={(appointment) =>
                setConfirmTarget({ type: 'appointment', item: appointment })
              }
            />
          )}

          {activeTab === 'layanan' && (
            <ServicesDoctors
              onBookService={(serviceName) => {
                setActiveTab('jadwal');
                openNewAppointmentDrawer(serviceName);
              }}
            />
          )}

          {activeTab === 'profil' && <ClinicProfile onShowToast={showToast} />}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav" aria-label="Navigasi ponsel">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-btn${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleNavigate(item.id)}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Slide-over Drawers */}
      <PatientForm
        isOpen={patientDrawerOpen}
        editingPatient={editingPatient}
        submitting={submittingPatient}
        onClose={() => {
          setPatientDrawerOpen(false);
          setEditingPatient(null);
        }}
        onSubmit={handleSavePatient}
      />

      <AppointmentForm
        isOpen={appointmentDrawerOpen}
        patients={patients}
        editingAppointment={editingAppointment}
        defaultService={defaultService}
        submitting={submittingAppointment}
        onClose={() => {
          setAppointmentDrawerOpen(false);
          setEditingAppointment(null);
          setDefaultService('');
        }}
        onSubmit={handleSaveAppointment}
        onGoToPatients={() => handleNavigate('pasien')}
      />

      {/* Custom Delete Confirmation Modal */}
      {confirmTarget && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
        >
          <div className="modal-card">
            <h2 id="confirm-modal-title" className="modal-title">
              {confirmTarget.type === 'patient'
                ? 'Hapus data pasien?'
                : 'Hapus jadwal konsultasi?'}
            </h2>
            <p className="modal-desc">
              {confirmTarget.type === 'patient'
                ? `Pasien "${confirmTarget.item.name}" beserta seluruh jadwal konsultasi miliknya akan dihapus permanen.`
                : `Jadwal ${confirmTarget.item.service} untuk "${
                    confirmTarget.item.patient?.name || 'pasien'
                  }" pada ${formatDateTime(confirmTarget.item.scheduledAt)} akan dihapus permanen.`}
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={deleting}
                onClick={() => setConfirmTarget(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={deleting}
                onClick={handleConfirmDelete}
              >
                {deleting ? 'Menghapus...' : 'Ya, hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
