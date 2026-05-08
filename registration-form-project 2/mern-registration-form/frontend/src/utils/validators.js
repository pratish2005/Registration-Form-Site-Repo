export const validators = {
  name:     (v) => (v.trim() ? '' : 'Name cannot be empty'),
  regNo:    (v) => (v.trim() ? '' : 'Registration Number cannot be empty'),
  marks:    (v) => (/^d+$/.test(v) && +v >= 0 && +v <= 100 ? '' : 'Marks must be 0–100'),
  address:  (v) => (v.trim() ? '' : 'Address cannot be empty'),
  email:    (v) => (/^[^s@]+@[^s@]+.[^s@]+$/.test(v) ? '' : 'Enter a valid email address'),
  password: (v) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*d)(?=.*[!@#$%^&*]).{8,}$/.test(v)
      ? ''
      : 'Must have uppercase, lowercase, number & special character (min 8)',
};

export const FIELDS = [
  { key: 'name',     label: 'Full Name',          type: 'text',     placeholder: 'John Doe',           half: true  },
  { key: 'regNo',    label: 'Registration Number', type: 'text',     placeholder: '2101234567',         half: true  },
  { key: 'marks',    label: 'Marks (0–100)',        type: 'number',   placeholder: '85',                 half: true  },
  { key: 'address',  label: 'Address',              type: 'text',     placeholder: 'Bhubaneswar, Odisha', half: true  },
  { key: 'email',    label: 'Email Address',        type: 'email',    placeholder: 'student@soa.ac.in',  half: false },
  { key: 'password', label: 'Password',             type: 'password', placeholder: 'Min 8 characters…',  half: false },
];
