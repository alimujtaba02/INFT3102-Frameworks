import React from 'react';

//for now, just a boilerplate nav bar
function NavBar() {
    //making sure the links work in the console for now
    const handleClick = (section) => {
        console.log(`Navigating to ${section}`);
    };

    return (
        //simple nav bar structure
        <nav className="site-nav">
            <ul>
                <li><a href="#home" onClick={() => handleClick('home')}>Home</a></li>
                <li><a href="#products" onClick={() => handleClick('products')}>Shop</a></li>
            </ul>
        </nav>
    );
}

export default NavBar;
