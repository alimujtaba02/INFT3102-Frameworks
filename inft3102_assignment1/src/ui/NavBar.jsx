import React from 'react';
//making sure the navbar works with react-router 
import { NavLink } from 'react-router-dom';

//making sure it handles clicks
function NavBar() {
  const handleClick = (route) => {
    console.log(`Navigating to ${route}`);
  };

  return (
    <nav className="site-nav">
      <ul>
        {/* Using NavLink to apply active class based on current route */}
        <li>
          {/*This is for the homepage*/}
          <NavLink 
            to="/" 
            end 
            onClick={() => handleClick('/')} 
            className={({ isActive }) => isActive ? 'active' : undefined}
          >
            Home
          </NavLink>
        </li>
        {/*This is for the products page*/}
        <li>
          <NavLink 
            to="/products" 
            onClick={() => handleClick('/products')} 
            className={({ isActive }) => isActive ? 'active' : undefined}
          >
            Products
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
