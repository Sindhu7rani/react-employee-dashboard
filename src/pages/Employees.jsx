import React, { useEffect, useState } from 'react';

function Employees() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [newEmp, setNewEmp] = useState({ firstName: '', lastName: '', email: '', department: '' });
  const [showAlert, setShowAlert] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');


  // Fetching Fake API Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://dummyjson.com/users');
        const json = await res.json();
        setData(json.users);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(true);
      }
    };
    fetchData();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEmp({ ...newEmp, [name]: value });
  };

  // Add new employee to data
  const handleAdd = (e) => {
    e.preventDefault();
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000); // hide after 3 sec

    const newEmployee = {
      id: data.length + 1,
      firstName: newEmp.firstName,
      lastName: newEmp.lastName,
      email: newEmp.email,
      company: { name: 'Sindhu Pvt. Ltd.', department: newEmp.department },
      image: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' // default avatar



    };
    setData([newEmployee, ...data]);
    setNewEmp({ firstName: '', lastName: '', email: '', department: '' }); // clear form
  };
  //delete emp
  const handleDelete = (id) => {
    const updatedData = data.filter(emp => emp.id !== id);
    setData(updatedData);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };


  return (

    <div className="container mt-4">
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search by name, email or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white">
          <h5 className="m-0">Add New Employee</h5>
        </div>
        <div className="card-body">
          <form className="row g-3" onSubmit={handleAdd}>
            <div className="col-md-3">
              <input
                type="text"
                name="firstName"
                className="form-control"
                placeholder="First Name"
                value={newEmp.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                name="lastName"
                className="form-control"
                placeholder="Last Name"
                value={newEmp.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email"
                value={newEmp.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                name="department"
                className="form-control"
                placeholder="Department"
                value={newEmp.department}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-1">
              <button type="submit" className="btn btn-primary w-100">Add</button>
            </div>
          </form>
        </div>
      </div>

      {/* Employee Table */}
      {showAlert && (
        <div className="alert alert-success text-center" role="alert">
          <p style={{ color: "green" }}>Employee added successfully!</p>
        </div>
      )}




      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="m-0">Employee Details Fake Api</h4>
        </div>

        <div className="card-body p-0">
          {error && (
            <p className="text-danger p-3 fs-5"> Error fetching employee data</p>
          )}

          {!error && data.length > 0 && (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <table className="table table-striped table-hover table-bordered m-0 text-center align-middle">
                <thead className="table-dark sticky-top">
                  <tr>
                    <th>ID</th>
                    <th>Photo</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Company</th>
                    <th>Department</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
  {data
    .filter((emp) =>
      `${emp.firstName} ${emp.lastName} ${emp.email} ${emp.company?.department}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .map((emp) => (
      <tr key={emp.id}>
        <td>{emp.id}</td>
        <td>
          <img
            src={emp.image}
            alt="profile"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
        </td>
        <td>{emp.firstName} {emp.lastName}</td>
        <td>{emp.email}</td>
        <td>{emp.company?.name}</td>
        <td>{emp.company?.department}</td>
        <td>
          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(emp.id)}>
            🗑️ Delete
          </button>
        </td>
      </tr>
    ))}
</tbody>

              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Employees;
