import React, { useState } from 'react';

function Tasks() {
  const [taskList, setTaskList] = useState([
    {
      id: 1,
      title: 'Create Login Page',
      assignedTo: 'Ravi Kumar',
      deadline: '2025-08-10',
      status: 'In Progress',
    },
    {
      id: 2,
      title: 'Fix API Bugs',
      assignedTo: 'Sindhu Rani',
      deadline: '2025-08-12',
      status: 'Pending',
    },
    {
      id: 3,
      title: 'Test Signup Flow',
      assignedTo: 'Pooja',
      deadline: '2025-08-14',
      status: 'Completed',
    },
  ]);

  const [form, setForm] = useState({
    title: '',
    assignedTo: '',
    deadline: '',
    status: 'Pending',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!form.title || !form.assignedTo || !form.deadline) {
      alert('Please fill in all fields');
      return;
    }

    const newTask = {
      id: taskList.length + 1,
      ...form,
    };
    setTaskList([...taskList, newTask]);
    setForm({ title: '', assignedTo: '', deadline: '', status: 'Pending' });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'Pending':
        return 'danger';
      case 'In Progress':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-info text-black">
          <h4 className="m-0">Tasks List Assigned to Employees</h4>
        </div>
        <div className="card-body">
          {/* Form to Add New Task */}
          <form className="row g-3 mb-4" onSubmit={handleAddTask}>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                name="title"
                placeholder="Task Title"
                value={form.title}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                name="assignedTo"
                placeholder="Assigned To"
                value={form.assignedTo}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-3">
              <input
                type="date"
                className="form-control"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-success">
                ➕ Add Task
              </button>
            </div>
          </form>

          {/* Task Table */}
          <table className="table table-hover table-bordered text-center align-middle">
            <thead className="table-dark sticky-top">
              <tr>
                <th>ID</th>
                <th>Task</th>
                <th>Assigned To</th>
                <th>Deadline</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {taskList.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.assignedTo}</td>
                  <td>{task.deadline}</td>
                  <td>
                    <span className={`badge bg-${getStatusBadge(task.status)} fs-6`}>
                      {task.status}
                    </span>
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

export default Tasks;
