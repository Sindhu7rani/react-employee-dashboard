import React, { useState } from 'react';

function Leaves() {
  const [leaveData, setLeaveData] = useState([
    {
      id: 1,
      name: 'Sindhu Rani',
      from: '2025-08-01',
      to: '2025-08-03',
      reason: 'Medical Leave',
      status: 'Pending',
    },
    {
      id: 2,
      name: 'Ravi Kumar',
      from: '2025-08-04',
      to: '2025-08-05',
      reason: 'Family Function',
      status: 'Pending',
    },
    {
      id: 3,
      name: 'Priya Singh',
      from: '2025-08-06',
      to: '2025-08-06',
      reason: 'Personal',
      status: 'Rejected',
    },
  ]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return 'success';
      case 'Pending':
        return 'warning';
      case 'Rejected':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  const updateStatus = (id, newStatus) => {
    const updatedLeaves = leaveData.map((leave) =>
      leave.id === id ? { ...leave, status: newStatus } : leave
    );
    setLeaveData(updatedLeaves);
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-secondary text-white">
          <h4 className="m-0">Leave Requests</h4>
        </div>

        <div className="card-body p-0">
          <table className="table table-hover table-bordered text-center align-middle m-0">
            <thead className="table-dark sticky-top">
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {leaveData.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.id}</td>
                  <td>{leave.name}</td>
                  <td>{leave.from}</td>
                  <td>{leave.to}</td>
                  <td>{leave.reason}</td>
                  <td>
                    <span className={`badge bg-${getStatusBadge(leave.status)} fs-6`}>
                      {leave.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => updateStatus(leave.id, 'Approved')}
                      disabled={leave.status === 'Approved'}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => updateStatus(leave.id, 'Rejected')}
                      disabled={leave.status === 'Rejected'}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Leaves;
