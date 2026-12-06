import { CLINIC_INFO } from '../config/clinic.js';

export default function ClinicLogo({ compact = false, showTagline = true }) {
  return (
    <div className={`clinic-logo${compact ? ' is-compact' : ''}`}>
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="clinic-logo-mark"
      >
        <rect width="44" height="44" rx="13" fill="#0F5C4D" />
        <path
          d="M12 31C12 21.5 18.5 14 29.5 12.5C30.5 23 23.5 31 12 31Z"
          fill="#268772"
          opacity="0.55"
        />
        <path
          d="M22 12V32M12 22H32"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="31.5" cy="12.5" r="2.8" fill="#A7F3D0" />
      </svg>

      <div className="clinic-logo-text">
        <span className="clinic-logo-name">{CLINIC_INFO.name}</span>
        {showTagline && (
          <span className="clinic-logo-tagline">{CLINIC_INFO.tagline}</span>
        )}
      </div>
    </div>
  );
}
