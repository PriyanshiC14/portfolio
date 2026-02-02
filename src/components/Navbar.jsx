import React from 'react';

const Navbar = () => {
  return (
    <nav className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBlock: '2rem' }}>
      <a href="#" style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.03em' }}>
        Portfolio.
      </a>
      <ul style={{ display: 'flex', gap: '2rem' }}>
        <li><a href="#about" style={{ fontSize: '0.95rem', fontWeight: '500' }}>About</a></li>
        <li><a href="#projects" style={{ fontSize: '0.95rem', fontWeight: '500' }}>Work</a></li>
        <li><a href="#contact" style={{ fontSize: '0.95rem', fontWeight: '500' }}>Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
