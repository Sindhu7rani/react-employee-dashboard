import React from 'react'

import logo1 from '../assets/logo1.png'
import { IoNotificationsCircleOutline } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import profileImg from '../assets/sindhu_image.jpg';


function Navbar({user}) {
  const today = new Date().toDateString();
  return (
    <nav className='navbar bg-black text-white px-4 py-2 d-flex justify-content-between align-items-center'>

      {/* Logo & Company */}
      <div className='d-flex align-items-center gap-3'>
        <img src={logo1} alt="logo" style={{ width: "50px" }} />
        <div>
          <h5 className='m-0'>Sindhu Pvt. Ltd.</h5>
          <small><a href="#" className='text-white'>@www.sindhu.com</a></small>
        </div>
      </div>


      {/* Right Icons & Info */}
      <div className="d-flex align-items-center gap-4">
        <IoNotificationsCircleOutline size={24} title="Notifications" />
        <span>Welcome, {user}</span>
        <img
          src={profileImg}
          alt="profile"
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            objectFit: 'cover'
          }}
        />


        <div className="small text-white">{today}</div>
        <button className="btn btn-outline-danger btn-sm">Logout</button>
      </div>
    </nav>
  )
}
export default Navbar;
