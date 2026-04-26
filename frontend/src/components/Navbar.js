import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar__inner">
          <NavLink to="/" className="navbar__logo">
            <span className="navbar__logo-icon">🤠</span>
            Repo<span>Rangers</span>
          </NavLink>
          <div className="navbar__links">
            <NavLink
              to="/"
              end
              className={({ isActive }) => 'navbar__link' + (isActive ? ' active' : '')}
            >
              ~/home
            </NavLink>
            <NavLink
              to="/members"
              className={({ isActive }) => 'navbar__link' + (isActive ? ' active' : '')}
            >
              ~/team
            </NavLink>
            <NavLink
              to="/add"
              className={({ isActive }) => 'navbar__link' + (isActive ? ' active' : '')}
            >
              ~/add-member
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
