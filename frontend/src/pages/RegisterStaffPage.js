import React, { useState } from 'react';
import axios from 'axios';

const RegisterStaffPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/staff/register-staff', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMsg('Staff registered successfully.');
    } catch {
      setMsg('Registration failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} value={form.name} required />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} value={form.email} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} value={form.password} required />
      <button type="submit">Register Staff</button>
      {msg && <p>{msg}</p>}
    </form>
  );
};

export default RegisterStaffPage;
