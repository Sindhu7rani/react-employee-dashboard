import React from 'react';

function Footer({comName}) {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      {/* Role Links */}
      <div>
        <small className="text-white">
          <a href="#" className="text-white text-decoration-none mx-2">@admin</a> |
          <a href="#" className="text-white text-decoration-none mx-2">@Staff</a> |
          <a href="#" className="text-white text-decoration-none mx-2">@TeamLead</a> |
          <a href="#" className="text-white text-decoration-none mx-2">@hr</a>
        </small>
        <small className="text-white">
          © {new Date().getFullYear()} {comName}| All rights reserved
        </small>
      </div>      
    </footer>
  );
}

export default Footer;
