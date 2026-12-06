import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  WifiOff,
} from 'lucide-react';
import { CLINIC_INFO } from '../config/clinic.js';

export default function ClinicProfile({ onShowToast }) {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    function handleOnline() {
      setIsOffline(false);
      setMapFailed(false);
    }
    function handleOffline() {
      setIsOffline(true);
    }
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  async function handleCopyAddress() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CLINIC_INFO.address);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CLINIC_INFO.address;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      onShowToast?.('Alamat disalin', 'success');
    } catch {
      onShowToast?.('Gagal menyalin alamat.', 'error');
    }
  }

  const showFallback = isOffline || mapFailed;

  return (
    <div className="page-stack">
      <section className="profile-hero-card">
        <div className="profile-hero-copy">
          <span className="badge badge-pine">Profil Fasilitas Kesehatan</span>
          <h2 className="profile-title">{CLINIC_INFO.name}</h2>
          <p className="profile-tagline">{CLINIC_INFO.tagline}</p>
          <p className="profile-description">{CLINIC_INFO.description}</p>
        </div>

        <ul className="profile-highlights">
          {CLINIC_INFO.highlights.map((item) => (
            <li key={item}>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="profile-grid">
        <section className="section-panel" aria-labelledby="hours-heading">
          <div className="panel-title-row">
            <Clock size={20} className="text-pine" aria-hidden="true" />
            <h3 id="hours-heading" className="section-title">
              Jam Praktik
            </h3>
          </div>

          <p className="section-subtitle" style={{ marginBottom: 12 }}>
            {CLINIC_INFO.hoursNote}
          </p>

          <div className="hours-list">
            {CLINIC_INFO.operatingHours.map((slot) => (
              <div key={slot.day} className="hours-item">
                <div>
                  <div className="hours-day">{slot.day}</div>
                  <div className="hours-note">{slot.note}</div>
                </div>
                <span className="badge badge-pine">{slot.time}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-panel" aria-labelledby="contact-heading">
          <div className="panel-title-row">
            <MapPin size={20} className="text-pine" aria-hidden="true" />
            <h3 id="contact-heading" className="section-title">
              Lokasi &amp; Kontak Klinik
            </h3>
          </div>

          <div className="map-embed-wrap">
            {showFallback ? (
              <div className="map-fallback-card" role="status">
                <WifiOff size={26} className="text-pine" aria-hidden="true" />
                <p className="map-fallback-title">Peta belum dapat dimuat</p>
                <p className="map-fallback-desc">
                  Periksa koneksi internet Anda atau buka lokasi klinik langsung di aplikasi Google Maps.
                </p>
                <p className="map-fallback-address">{CLINIC_INFO.address}</p>
                <a
                  href={CLINIC_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Buka di Google Maps</span>
                </a>
              </div>
            ) : (
              <iframe
                src={CLINIC_INFO.mapsEmbedSrc}
                title={`Peta lokasi ${CLINIC_INFO.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="clinic-map-iframe"
                onError={() => setMapFailed(true)}
              />
            )}
          </div>

          <div className="map-address-box">
            <div className="contact-item">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <div className="contact-label">Alamat Lengkap</div>
                <div className="contact-value">{CLINIC_INFO.address}</div>
              </div>
            </div>

            <div className="contact-item">
              <Phone size={18} aria-hidden="true" />
              <div>
                <div className="contact-label">Nomor Telepon / WhatsApp</div>
                <div className="contact-value">{CLINIC_INFO.phone}</div>
              </div>
            </div>

            <div className="map-actions">
              <a
                href={CLINIC_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Buka di Google Maps</span>
              </a>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyAddress}
              >
                <Copy size={15} aria-hidden="true" />
                <span>Salin alamat</span>
              </button>

              <a href={CLINIC_INFO.phoneHref} className="btn btn-secondary btn-sm">
                <Phone size={15} aria-hidden="true" />
                <span>Telepon</span>
              </a>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-complete btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
