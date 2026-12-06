const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Tidak dapat terhubung ke server Klinik Sindangwangi Medisha. Pastikan backend sedang berjalan.'
    );
  }

  const contentType = response.headers.get('content-type') || '';
  let data = null;

  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  } else {
    try {
      const text = await response.text();
      data = text ? { message: text } : null;
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const errorMessage =
      data?.message ||
      `Permintaan gagal dengan kode status ${response.status}.`;
    const err = new Error(errorMessage);
    err.status = response.status;
    err.details = data?.errors;
    throw err;
  }

  return data;
}

export function checkHealth() {
  return request('/api/health');
}

export function getPatients(query = '') {
  const trimmed = query.trim();
  const suffix = trimmed ? `?q=${encodeURIComponent(trimmed)}` : '';
  return request(`/api/patients${suffix}`);
}

export function createPatient(payload) {
  return request('/api/patients', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updatePatient(id, payload) {
  return request(`/api/patients/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deletePatient(id) {
  return request(`/api/patients/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function getAppointments(status = '') {
  const trimmed = status.trim();
  const suffix =
    trimmed && trimmed !== 'semua'
      ? `?status=${encodeURIComponent(trimmed)}`
      : '';
  return request(`/api/appointments${suffix}`);
}

export function createAppointment(payload) {
  return request('/api/appointments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateAppointment(id, payload) {
  return request(`/api/appointments/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteAppointment(id) {
  return request(`/api/appointments/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
