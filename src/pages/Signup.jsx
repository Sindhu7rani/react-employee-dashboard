import React from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Sign Up</h2>
      <form className="w-50 mx-auto" onSubmit={handleSubmit}>
        <input type="text" className="form-control mb-3" placeholder="Name" required />
        <input type="email" className="form-control mb-3" placeholder="Email" required />
        <input type="password" className="form-control mb-3" placeholder="Password" required />
        <button className="btn btn-primary w-100">Register</button>
      </form>
    </div>
  );
}

export default Signup;
