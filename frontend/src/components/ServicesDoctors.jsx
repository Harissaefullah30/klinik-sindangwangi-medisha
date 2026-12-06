import { CalendarPlus, Clock3, UserRound } from 'lucide-react';
import { SERVICES_CATALOG } from '../config/clinic.js';
import ServiceIcon from './ServiceIcon.jsx';

export default function ServicesDoctors({ onBookService }) {
  return (
    <div className="page-stack">
      <section className="page-intro-card">
        <div>
          <h2 className="section-title">Layanan &amp; Jadwal Dokter</h2>
          <p className="section-subtitle">
            Informasi enam poli layanan utama dan jadwal dokter praktik di Klinik Sindangwangi Medisha.
          </p>
        </div>
      </section>

      <div className="services-catalog-grid">
        {SERVICES_CATALOG.map((service) => (
          <article key={service.code} className="service-catalog-card">
            <div className="service-catalog-head">
              <div
                className="service-icon-box"
                style={{ backgroundColor: '#E4F1EC', color: service.accent }}
              >
                <ServiceIcon service={service.name} size={22} />
              </div>
              <div className="service-catalog-title-wrap">
                <span className="service-code">{service.code}</span>
                <h3 className="card-title">{service.name}</h3>
              </div>
            </div>

            <p className="service-catalog-desc">{service.description}</p>

            <div className="service-hours-pill">
              <Clock3 size={16} aria-hidden="true" />
              <span>{service.hours}</span>
            </div>

            <div className="doctors-list">
              <p className="doctors-heading">Dokter &amp; Tenaga Medis</p>
              {service.doctors.map((doctor) => (
                <div key={doctor.name} className="doctor-row">
                  <div className="doctor-icon-badge" aria-hidden="true">
                    <UserRound size={15} />
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-name">{doctor.name}</div>
                    <div className="doctor-meta">
                      {doctor.role} • {doctor.schedule}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm service-book-btn"
              onClick={() => onBookService(service.name)}
            >
              <CalendarPlus size={16} aria-hidden="true" />
              <span>Buat jadwal {service.name}</span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
