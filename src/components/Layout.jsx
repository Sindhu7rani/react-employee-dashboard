import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
import '../index.css';

function Layout() {
  return (
    <div>
      <div>
      <Navbar user="Sindhu" />
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1 p-3">
          <Outlet />
        </div>
      </div>
      <Footer comName="Sindhu Pvt. Ltd." />
      </div>
    </div>
  );
}

export default Layout;
