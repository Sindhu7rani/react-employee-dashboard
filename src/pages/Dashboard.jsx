import React from 'react';
import DashboardCard from '../components/DashboardCard';

function Dashboard() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Welcome to Sindhu Pvt. Ltd. Admin Dashboard</h2>

      {/* Grid row with gap and alignment */}
      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
          <DashboardCard title="Total Employees" count={30} bgColor="bg-primary" to="/employees" />
        </div>
        <div className="col-md-4">
          <DashboardCard title="Tasks Assigned" count={32} bgColor="bg-success" to="/tasks" />
        </div>
        <div className="col-md-4">
          <DashboardCard title="Leaves Pending" count={4} bgColor="bg-warning" to="/leaves" />
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
