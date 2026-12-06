export function EmptyQueueIllustration() {
  return (
    <svg
      width="120"
      height="88"
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="14" y="16" width="92" height="58" rx="14" fill="#EAF2EE" stroke="#C5D8CE" strokeWidth="1.5" />
      <rect x="26" y="29" width="44" height="8" rx="4" fill="#0F5C4D" opacity="0.25" />
      <rect x="26" y="44" width="66" height="8" rx="4" fill="#0F5C4D" opacity="0.16" />
      <rect x="26" y="57" width="38" height="6" rx="3" fill="#0F5C4D" opacity="0.12" />
      <circle cx="88" cy="30" r="12" fill="#0F5C4D" />
      <path d="M88 25V30.5L91.5 32.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EmptyPatientsIllustration() {
  return (
    <svg
      width="120"
      height="88"
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="18" y="16" width="84" height="58" rx="14" fill="#EAF2EE" stroke="#C5D8CE" strokeWidth="1.5" />
      <circle cx="46" cy="40" r="11" fill="#0F5C4D" opacity="0.22" />
      <path d="M31 61C31 54.4 37.7 50 46 50C54.3 50 61 54.4 61 61" fill="#0F5C4D" opacity="0.22" />
      <rect x="66" y="34" width="24" height="6" rx="3" fill="#0F5C4D" opacity="0.3" />
      <rect x="66" y="45" width="18" height="6" rx="3" fill="#0F5C4D" opacity="0.18" />
      <circle cx="92" cy="64" r="13" fill="#0F5C4D" />
      <path d="M92 58.5V69.5M86.5 64H97.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function EmptyAppointmentsIllustration() {
  return (
    <svg
      width="120"
      height="88"
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="20" y="18" width="80" height="56" rx="12" fill="#EAF2EE" stroke="#C5D8CE" strokeWidth="1.5" />
      <path d="M20 33H100" stroke="#C5D8CE" strokeWidth="1.5" />
      <rect x="38" y="11" width="6" height="12" rx="3" fill="#0F5C4D" />
      <rect x="76" y="11" width="6" height="12" rx="3" fill="#0F5C4D" />
      <rect x="32" y="43" width="22" height="8" rx="4" fill="#0F5C4D" opacity="0.25" />
      <rect x="60" y="43" width="28" height="8" rx="4" fill="#F59E0B" opacity="0.45" />
      <rect x="32" y="56" width="38" height="7" rx="3.5" fill="#0F5C4D" opacity="0.16" />
    </svg>
  );
}

export function ClinicMapIllustration() {
  return (
    <svg
      viewBox="0 0 460 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="clinic-map-svg"
      role="img"
      aria-label="Ilustrasi peta lokasi Klinik Sindangwangi Medisha"
    >
      <rect width="460" height="220" rx="16" fill="#E6EFEA" />
      {/* Blok area hijau */}
      <rect x="22" y="20" width="120" height="74" rx="10" fill="#D4E4DC" />
      <rect x="310" y="22" width="126" height="68" rx="10" fill="#D4E4DC" />
      <rect x="24" y="132" width="132" height="66" rx="10" fill="#D4E4DC" />
      <rect x="302" y="128" width="134" height="70" rx="10" fill="#D4E4DC" />

      {/* Jalan utama & persimpangan */}
      <path d="M0 112H460" stroke="#FFFFFF" strokeWidth="22" />
      <path d="M0 112H460" stroke="#C6D6CE" strokeWidth="1.5" strokeDasharray="8 8" />
      <path d="M224 0V220" stroke="#FFFFFF" strokeWidth="18" />
      <path d="M224 0V220" stroke="#C6D6CE" strokeWidth="1.5" strokeDasharray="8 8" />

      {/* Jalur akses sekunder */}
      <path d="M168 0V100" stroke="#F4F8F6" strokeWidth="10" />
      <path d="M286 122V220" stroke="#F4F8F6" strokeWidth="10" />

      {/* Pin Lokasi Klinik */}
      <circle cx="224" cy="108" r="34" fill="#0F5C4D" opacity="0.12" />
      <circle cx="224" cy="108" r="20" fill="#0F5C4D" opacity="0.22" />
      <path
        d="M224 52C209.6 52 198 63.6 198 78C198 96.4 224 120 224 120C224 120 250 96.4 250 78C250 63.6 238.4 52 224 52Z"
        fill="#0F5C4D"
      />
      <circle cx="224" cy="78" r="11" fill="#FFFFFF" />
      <path d="M224 72.5V83.5M218.5 78H229.5" stroke="#0F5C4D" strokeWidth="2.5" strokeLinecap="round" />

      {/* Label Jalan Placeholder */}
      <rect x="28" y="102" width="132" height="20" rx="6" fill="#FFFFFF" stroke="#C5D8CE" />
      <text x="94" y="116" textAnchor="middle" fill="#2A423A" fontSize="10" fontWeight="600" fontFamily="Figtree, sans-serif">
        Jl. Raya Sindangwangi
      </text>

      <rect x="268" y="66" width="166" height="28" rx="8" fill="#0F5C4D" />
      <text x="351" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Figtree, sans-serif">
        Klinik Sindangwangi Medisha
      </text>
    </svg>
  );
}
