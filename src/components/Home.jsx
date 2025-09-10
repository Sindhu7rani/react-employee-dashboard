import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";

function Footer() {
  return (
    <footer className="bg-dark text-white py-3 mt-5">
      <div className="container text-center">
        <p className="mb-2">© 2025 Sindhu Pvt. Ltd. All Rights Reserved.</p>
        <div>
          <Link to="/login/admin" className="btn btn-outline-light btn-sm mx-2">Admin Login</Link>
          <Link to="/login/hr" className="btn btn-outline-light btn-sm mx-2">HR Login</Link>
          <Link to="/login/tl" className="btn btn-outline-light btn-sm mx-2">TL Login</Link>
          <Link to="/login/employee" className="btn btn-outline-light btn-sm mx-2">Employee Login</Link>
        </div>
      </div>
    </footer>
  );
}

function LandingPage() {
  return (
    <div>
      {/* Header */} 
      <Header />

      {/* Body */}
      <section className="container text-center my-5">
        <h1 className="fw-bold">Welcome to Sindhu Pvt. Ltd. 🚀</h1>
        <p className="lead text-muted mt-3">
          We are a growing company focused on empowering employees and building smart solutions.  
          Our Employee Management System helps streamline tasks, track leaves, and improve productivity.
        </p>

        <div className="mt-4">
          <img
            src="https://via.placeholder.com/600x250"
            alt="Company Banner"
            className="img-fluid rounded shadow"
          />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default LandingPage;
