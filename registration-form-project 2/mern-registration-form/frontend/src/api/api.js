const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

export const studentAPI = {
  register: (data) =>
    fetch(`${BASE}/students/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  list: () =>
    fetch(`${BASE}/students`).then((r) => r.json()),
};
