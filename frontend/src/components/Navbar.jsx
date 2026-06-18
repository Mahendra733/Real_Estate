import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand" style={{ display: 'flex', alignItems: 'center', gap: '10px' }} onClick={closeMenu}>
          <Building2 size={28} color="var(--primary-color)" />
          <span>Amaravati Estates</span>
        </Link>
        
        {/* Hamburger Icon for Mobile */}
        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <X size={28} color="var(--text-light)" /> : <Menu size={28} color="var(--text-light)" />}
        </div>

        {/* Navigation Links */}
        <ul className={`navbar-nav ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><a href="#services" onClick={closeMenu}>Services</a></li>
          <li><a href="#consult" onClick={closeMenu}>Consultation</a></li>
          <li><Link to="/admin" className="btn btn-secondary" style={{ padding: '5px 15px', borderRadius: '5px' }} onClick={closeMenu}>Admin</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
