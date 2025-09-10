import React from 'react';
import { Link } from 'react-router-dom';

function DashboardCard({ title, count, bgColor, to }) {
  return (
    <Link to={to} className="text-decoration-none mb-3">
      <div className={`card text-white ${bgColor} shadow`}>
        <div className="card-body text-center">
          <h5 className="card-title">{title}</h5>
          <p className="card-text fs-3">{count}</p>
        </div>
      </div>
    </Link>
  );
}

export default DashboardCard;
