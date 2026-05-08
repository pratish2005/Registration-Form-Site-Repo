import { useState } from 'react';
import { validators, FIELDS } from '../utils/validators';
import PasswordStrength from './PasswordStrength';
import { studentAPI } from '../api/api';

const INIT = { name: '', regNo: '', marks: '', address: '', email: '', password: '' };

export default function RegistrationForm({ onRegistered }) {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [serverMsg, setServerMsg] = useState('');

  const change = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (touched[key]) setErrors((p) => ({ ...p, [key]: validators[key]?.(value) ?? '' }));
  };

  const blur = (key) => {
    setTouched((p) => ({ ...p, [key]: true }));
    setErrors((p) => ({ ...p, [key]: validators[key]?.(form[key]) ?? '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(INIT).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const errs = {};
    Object.keys(validators).forEach((k) => {
      const msg = validators[k](form[k] ?? '');
      if (msg) errs[k] = msg;
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const res = await studentAPI.register({ ...form, marks: Number(form.marks) });
    if (res.success) {
      setStatus('success');
      setServerMsg('Student registered successfully!');
      setForm(INIT); setErrors({}); setTouched({});
      onRegistered?.();
    } else {
      setStatus('error');
      setServerMsg(res.error || 'Registration failed');
    }
  };

  return (
    <div>
      {status === 'success' && <div className="alert success">✅ {serverMsg}</div>}
      {status === 'error'   && <div className="alert error">❌ {serverMsg}</div>}
      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="grid-2">
          {FIELDS.map(({ key, label, type, placeholder, half }) => (
            <div key={key} className="field" style={half ? {} : { gridColumn: '1 / -1' }}>
              <label htmlFor={key}>{label}</label>
              <input id={key} type={type} placeholder={placeholder}
                className={errors[key] && touched[key] ? 'error' : ''}
                value={form[key]}
                onChange={(e) => change(key, e.target.value)}
                onBlur={() => blur(key)} />
              {key === 'password' && <PasswordStrength password={form.password} />}
              {errors[key] && touched[key] && <span className="field-error">⚠ {errors[key]}</span>}
            </div>
          ))}
        </div>
        <button className="btn-primary" type="submit">Register Student</button>
      </form>
    </div>
  );
}
