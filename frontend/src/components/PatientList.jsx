import { Pencil, Phone, Search, Trash2, UserPlus } from 'lucide-react';
import { EmptyPatientsIllustration } from './EmptyIllustrations.jsx';
import PatientAvatar from './PatientAvatar.jsx';

export default function PatientList({
  patients,
  visitCounts,
  loading,
  searchQuery,
  genderFilter,
  sortBy,
  onSearchChange,
  onGenderFilterChange,
  onSortChange,
  onAddNew,
  onEdit,
  onRequestDelete,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPatients = patients
    .filter((patient) => {
      if (genderFilter !== 'semua' && patient.gender !== genderFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      const nameMatch = (patient.name || '').toLowerCase().includes(normalizedQuery);
      const phoneMatch = (patient.phone || '').toLowerCase().includes(normalizedQuery);
      return nameMatch || phoneMatch;
    })
    .sort((a, b) => {
      if (sortBy === 'nama-az') {
        return (a.name || '').localeCompare(b.name || '', 'id-ID');
      }
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

  const hasActiveFilter = Boolean(normalizedQuery) || genderFilter !== 'semua';

  return (
    <div className="page-stack">
      <div className="list-toolbar">
        <div className="toolbar-top">
          <div>
            <h2 className="section-title">Daftar Pasien</h2>
            <p className="section-subtitle">
              Menampilkan {filteredPatients.length} dari {patients.length} pasien terdaftar.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={onAddNew}>
            <UserPlus size={18} aria-hidden="true" />
            <span>Tambah pasien</span>
          </button>
        </div>

        <div className="toolbar-controls">
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <label htmlFor="patient-search" className="sr-only">
              Cari nama pasien atau nomor HP
            </label>
            <input
              id="patient-search"
              type="search"
              className="input input-with-icon"
              placeholder="Cari nama pasien atau nomor HP..."
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="patient-gender-filter" className="sr-only">
              Filter jenis kelamin
            </label>
            <select
              id="patient-gender-filter"
              className="select"
              value={genderFilter}
              onChange={(event) => onGenderFilterChange(event.target.value)}
            >
              <option value="semua">Semua gender</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          <div>
            <label htmlFor="patient-sort" className="sr-only">
              Urutkan pasien
            </label>
            <select
              id="patient-sort"
              className="select"
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value)}
            >
              <option value="terbaru">Urut: Terbaru</option>
              <option value="nama-az">Urut: Nama A–Z</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="skeleton-grid" aria-busy="true" aria-label="Memuat daftar pasien">
          <div className="skeleton-card" />
          <div className="skeleton-card" />
          <div className="skeleton-card" />
        </div>
      ) : patients.length === 0 ? (
        <div className="empty-state">
          <EmptyPatientsIllustration />
          <h3 className="empty-state-title">Belum ada data pasien</h3>
          <p className="empty-state-desc">
            Tambahkan pasien pertama untuk mulai mencatat keluhan dan menjadwalkan konsultasi di Klinik Sindangwangi Medisha.
          </p>
          <button type="button" className="btn btn-primary" onClick={onAddNew}>
            <UserPlus size={18} aria-hidden="true" />
            <span>Tambah pasien pertama</span>
          </button>
        </div>
      ) : filteredPatients.length === 0 ? (
        <div className="empty-state">
          <EmptyPatientsIllustration />
          <h3 className="empty-state-title">Pasien tidak ditemukan</h3>
          <p className="empty-state-desc">
            Tidak ada data pasien yang sesuai dengan pencarian atau filter jenis kelamin saat ini.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onSearchChange('');
                onGenderFilterChange('semua');
              }}
            >
              Reset filter pasien
            </button>
          )}
        </div>
      ) : (
        <div className="cards-grid">
          {filteredPatients.map((patient) => {
            const visits = visitCounts[patient._id] || 0;
            return (
              <article key={patient._id} className="data-card">
                <div className="card-header-flex">
                  <div className="card-person">
                    <PatientAvatar name={patient.name} size="md" />
                    <div style={{ minWidth: 0 }}>
                      <h3 className="card-title">{patient.name}</h3>
                      <p className="card-subtitle">
                        <Phone size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                        {patient.phone}
                      </p>
                    </div>
                  </div>
                  <span className="badge badge-pine">{visits} kunjungan</span>
                </div>

                <div className="card-meta-pills">
                  <span className="badge badge-neutral">{patient.gender}</span>
                  <span className="badge badge-neutral">{patient.age} tahun</span>
                </div>

                <div className="note-box">
                  <strong>Keluhan:</strong>{' '}
                  {patient.complaint ? patient.complaint : 'Tidak ada catatan keluhan.'}
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(patient)}
                  >
                    <Pencil size={15} aria-hidden="true" />
                    <span>Ubah</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={() => onRequestDelete(patient)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
