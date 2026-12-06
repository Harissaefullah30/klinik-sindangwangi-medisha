import { getAvatarTone, getInitials } from '../utils.js';

export default function PatientAvatar({ name = '', size = 'md' }) {
  const initials = getInitials(name);
  const tone = getAvatarTone(name);

  return (
    <span
      className={`patient-avatar patient-avatar-${size}`}
      style={{
        backgroundColor: tone.bg,
        color: tone.text,
        borderColor: tone.border,
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
