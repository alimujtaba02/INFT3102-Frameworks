import React from 'react';
//for now, making a boilerplate header
function Header({title}) {
    //will pass a prop into this during the call to test
    return (
        <header className="site-header">
            <h2>{title}</h2>
        </header>
    );
}
export default Header;
