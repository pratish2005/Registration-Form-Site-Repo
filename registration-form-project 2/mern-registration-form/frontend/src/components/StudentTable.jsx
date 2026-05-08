import { useState, useEffect } from 'react';
import { studentAPI } from '../api/api';

export default function StudentTable() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI.list().then((data) => {
      if (Array.isArray(data)) setStudents(data);
      setLoading(false);
    });
  }, []);

  const gradeClass = (m) => m >= 71 ? 'marks-high' : m >= 41 ? 'marks-mid' : 'marks-low';
  const grade      = (m) => m >= 71 ? 'Distinction' : m >= 41 ? 'Pass' : 'Fail';

  if (loading) return <p style={{ color: '#6b7280' }}>Loading students…</p>;
  if (students.length === 0) return <p style={{ color: '#6b7280' }}>No students registered yet.</p>;

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Reg No</th><th>Marks</th><th>Grade</th><th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s._id}>
              <td style={{ color: '#6b7280' }}>{i + 1}</td>
              <td style={{ fontWeight: 600 }}>{s.name}</td>
              <td style={{ fontFamily: 'monospace', color: '#9ca3af' }}>{s.regNo}</td>
              <td className={gradeClass(s.marks)}>{s.marks}</td>
              <td><span style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', borderRadius: '99px', background: s.marks >= 71 ? 'rgba(34,197,94,0.1)' : s.marks >= 41 ? 'rgba(251,191,36,0.1)' : 'rgba(239,68,68,0.1)', color: s.marks >= 71 ? '#4ade80' : s.marks >= 41 ? '#fbbf24' : '#f87171' }}>{grade(s.marks)}</span></td>
              <td style={{ color: '#38bdf8', fontSize: '0.8125rem' }}>{s.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
