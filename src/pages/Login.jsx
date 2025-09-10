import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // const mail,pass
    const correctEmail = 'admin@sindhu.com';
    const correctPassword = '1234';

    if (form.email === correctEmail && form.password === correctPassword) {
      navigate('/ems');
    } else {
      setError('Invalid email or password!');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Login to Sindhu Pvt. Ltd.</h2>
      <form className="w-50 mx-auto" onSubmit={handleSubmit}>
        {error && <p className="text-danger text-center">{error}</p>}

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button className="btn btn-success w-100">Login</button>
      </form>
    </div>
  );
}

export default Login;
