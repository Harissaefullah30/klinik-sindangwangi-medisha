import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { GENDER_OPTIONS } from '../utils.js';

const EMPTY_FORM = {
  name: '',
  age: '',
  gender: 'Laki-laki',
  phone: '',
  complaint: '',
};

export default function PatientForm({
  isOpen,
  editingPatient,
  submitting,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingPatient) {
      setForm({
        name: editingPatient.name || '',
        age: editingPatient.age ?? '',
        gender: editingPatient.gender || 'Laki-laki',
        phone: editingPatient.phone || '',
        complaint: editingPatient.complaint || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingPatient, isOpen]);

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
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const ageNum = Number(form.age);

    if (trimmedName.length < 2) {
      nextErrors.name = 'Nama pasien minimal 2 karakter.';
    }
    if (form.age === '' || !Number.isInteger(ageNum) || ageNum < 0 || ageNum > 130) {
      nextErrors.age = 'Usia harus bilangan bulat antara 0 sampai 130 tahun.';
    }
    if (!GENDER_OPTIONS.includes(form.gender)) {
      nextErrors.gender = 'Pilih jenis kelamin yang tersedia.';
    }
    if (trimmedPhone.length < 8) {
      nextErrors.phone = 'Nomor HP minimal 8 karakter.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    const ok = await onSubmit({
      name: form.name.trim(),
      age: Number(form.age),
      gender: form.gender,
      phone: form.phone.trim(),
      complaint: form.complaint.trim(),
    });

    if (ok) {
      setForm(EMPTY_FORM);
      setErrors({});
      onClose();
    }
  }

  const isEditing = Boolean(editingPatient);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="patient-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <h2 id="patient-drawer-title" className="drawer-title">
              {isEditing ? 'Ubah Data Pasien' : 'Tambah Pasien Baru'}
            </h2>
            <p className="drawer-subtitle">
              {isEditing
                ? `Memperbarui profil ${editingPatient.name}.`
                : 'Lengkapi identitas pasien untuk disimpan ke Klinik Sindangwangi Medisha.'}
            </p>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Tutup panel formulir pasien"
            disabled={submitting}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field-label" htmlFor="patient-name">
                Nama lengkap <span className="required-mark">*</span>
              </label>
              <input
                id="patient-name"
                name="name"
                type="text"
                className="input"
                placeholder="Contoh: Siti Rahmawati"
                value={form.name}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-row-2">
              <div className="field">
                <label className="field-label" htmlFor="patient-age">
                  Usia (tahun) <span className="required-mark">*</span>
                </label>
                <input
                  id="patient-age"
                  name="age"
                  type="number"
                  min="0"
                  max="130"
                  step="1"
                  className="input"
                  placeholder="0 - 130"
                  value={form.age}
                  onChange={handleChange}
                  disabled={submitting}
                />
                {errors.age && <span className="field-error">{errors.age}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="patient-gender">
                  Jenis kelamin <span className="required-mark">*</span>
                </label>
                <select
                  id="patient-gender"
                  name="gender"
                  className="select"
                  value={form.gender}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {GENDER_OPTIONS.map((gender) => (
                    <option key={gender} value={gender}>
                      {gender}
                    </option>
                  ))}
                </select>
                {errors.gender && <span className="field-error">{errors.gender}</span>}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="patient-phone">
                Nomor HP <span className="required-mark">*</span>
              </label>
              <input
                id="patient-phone"
                name="phone"
                type="tel"
                className="input"
                placeholder="Contoh: 0812-0000-0101"
                value={form.phone}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="patient-complaint">
                Keluhan awal (opsional)
              </label>
              <textarea
                id="patient-complaint"
                name="complaint"
                className="textarea"
                placeholder="Contoh: Demam ringan dan batuk berdahak sejak semalam"
                value={form.complaint}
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
                    : 'Daftarkan pasien'}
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
        </div>
      </div>
    </div>
  );
}
