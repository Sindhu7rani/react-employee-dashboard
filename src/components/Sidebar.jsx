import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  const linkStyle = {
    padding: '10px 15px',
    borderRadius: '5px',
    display: 'block',
    color: 'black',
    textDecoration: 'none',
    fontWeight: '500',
  };

  const activeStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    backgroundColor: '#17181aff',
    transform: 'scale(1.05)',
    transition: 'all 0.2s',
    color:'white'
  };

  return (
    <div
      className="bg-white p-3 shadow-sm"
      style={{ height: '100vh', width: '220px'}}
    >
      <h4 className="mb-4 text-white fw-bold text-center">Menu</h4>
      <ul className="list-unstyled">
        <li className="mb-2">
          <NavLink
            to="/"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : {})
            })}
          >
            Dashboard
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink
            to="/employees"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : {})
            })}
          >
            Employees
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink
            to="/tasks"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : {})
            })}
          >
            Tasks
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink
            to="/leaves"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : {})
            })}
          >
            Leaves
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
