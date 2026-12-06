import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  SERVICE_OPTIONS,
  STATUS_OPTIONS,
  getDefaultDateTimeLocal,
  toDateTimeLocalValue,
} from '../utils.js';

function createInitialState(patients, editingAppointment, defaultService) {
  if (editingAppointment) {
    const patientId =
      typeof editingAppointment.patient === 'object'
        ? editingAppointment.patient?._id || ''
        : editingAppointment.patient || '';
    return {
      patient: patientId,
      service: editingAppointment.service || SERVICE_OPTIONS[0],
      doctor: editingAppointment.doctor || '',
      scheduledAt: toDateTimeLocalValue(editingAppointment.scheduledAt),
      status: editingAppointment.status || 'menunggu',
      notes: editingAppointment.notes || '',
    };
  }

  return {
    patient: patients[0]?._id || '',
    service:
      defaultService && SERVICE_OPTIONS.includes(defaultService)
        ? defaultService
        : SERVICE_OPTIONS[0],
    doctor: '',
    scheduledAt: getDefaultDateTimeLocal(),
    status: 'menunggu',
    notes: '',
  };
}

export default function AppointmentForm({
  isOpen,
  patients,
  editingAppointment,
  defaultService,
  submitting,
  onClose,
  onSubmit,
  onGoToPatients,
}) {
  const [form, setForm] = useState(() =>
    createInitialState(patients, editingAppointment, defaultService)
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(createInitialState(patients, editingAppointment, defaultService));
    setErrors({});
  }, [editingAppointment, defaultService, isOpen]);

  useEffect(() => {
    if (!editingAppointment && !form.patient && patients.length > 0) {
      setForm((prev) => ({ ...prev, patient: patients[0]._id }));
    }
  }, [patients, editingAppointment, form.patient]);

  useEffect(() => {
    if (!isOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape' && !submitting) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!form.patient) {
      nextErrors.patient = 'Pilih pasien terlebih dahulu.';
    }
    if (!SERVICE_OPTIONS.includes(form.service)) {
      nextErrors.service = 'Pilih jenis layanan konsultasi.';
    }
    if (form.doctor.trim().length < 2) {
      nextErrors.doctor = 'Nama dokter minimal 2 karakter.';
    }
    if (!form.scheduledAt || Number.isNaN(new Date(form.scheduledAt).getTime())) {
      nextErrors.scheduledAt = 'Tanggal dan jam konsultasi wajib diisi.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    const ok = await onSubmit({
      patient: form.patient,
      service: form.service,
      doctor: form.doctor.trim(),
      scheduledAt: new Date(form.scheduledAt).toISOString(),
      status: form.status,
      notes: form.notes.trim(),
    });

    if (ok) {
      setForm(createInitialState(patients, null, ''));
      setErrors({});
      onClose();
    }
  }

  const isEditing = Boolean(editingAppointment);
  const hasPatients = patients.length > 0;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <h2 id="appointment-drawer-title" className="drawer-title">
              {isEditing ? 'Ubah Jadwal Konsultasi' : 'Buat Jadwal Konsultasi'}
            </h2>
            <p className="drawer-subtitle">
              {isEditing
                ? 'Perbarui layanan, dokter, waktu, atau status kunjungan.'
                : 'Pilih pasien terdaftar dan tentukan jadwal pemeriksaannya.'}
            </p>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Tutup panel formulir jadwal"
            disabled={submitting}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {!hasPatients ? (
            <div className="callout-warning">
              <p>
                Belum ada pasien terdaftar. Daftarkan minimal satu pasien terlebih dahulu sebelum membuat jadwal konsultasi.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onClose();
                  onGoToPatients();
                }}
              >
                Buka halaman Pasien
              </button>
            </div>
          ) : (
            <form className="form-stack" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field-label" htmlFor="appointment-patient">
                  Pasien <span className="required-mark">*</span>
                </label>
                <select
                  id="appointment-patient"
                  name="patient"
                  className="select"
                  value={form.patient}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  <option value="">-- Pilih pasien --</option>
                  {patients.map((patient) => (
                    <option key={patient._id} value={patient._id}>
                      {patient.name} — {patient.phone}
                    </option>
                  ))}
                </select>
                {errors.patient && <span className="field-error">{errors.patient}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="appointment-service">
                  Layanan <span className="required-mark">*</span>
                </label>
                <select
                  id="appointment-service"
                  name="service"
                  className="select"
                  value={form.service}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && <span className="field-error">{errors.service}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="appointment-doctor">
                  Dokter pemeriksa <span className="required-mark">*</span>
                </label>
                <input
                  id="appointment-doctor"
                  name="doctor"
                  type="text"
                  className="input"
                  placeholder="Contoh: dr. Raka Pratama"
                  value={form.doctor}
                  onChange={handleChange}
                  disabled={submitting}
                />
                {errors.doctor && <span className="field-error">{errors.doctor}</span>}
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label className="field-label" htmlFor="appointment-datetime">
                    Waktu konsultasi <span className="required-mark">*</span>
                  </label>
                  <input
                    id="appointment-datetime"
                    name="scheduledAt"
                    type="datetime-local"
                    className="input"
                    value={form.scheduledAt}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                  {errors.scheduledAt && (
                    <span className="field-error">{errors.scheduledAt}</span>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="appointment-status">
                    Status
                  </label>
                  <select
                    id="appointment-status"
                    name="status"
                    className="select"
                    value={form.status}
                    onChange={handleChange}
                    disabled={submitting}
                  >
                    {STATUS_OPTIONS.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="appointment-notes">
                  Catatan (opsional)
                </label>
                <textarea
                  id="appointment-notes"
                  name="notes"
                  className="textarea"
                  placeholder="Contoh: Kontrol ulang tekanan darah dan ambil hasil lab"
                  value={form.notes}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting
                    ? 'Menyimpan...'
                    : isEditing
                      ? 'Simpan perubahan'
                      : 'Buat jadwal'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={submitting}
                  onClick={onClose}
                >
                  Batal
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
