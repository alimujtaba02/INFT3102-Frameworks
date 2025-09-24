//importing all the componeents for boilerplate
import React from 'react';
import Header from './ui/Header';
import NavBar from './ui/NavBar';
import Footer from './ui/Footer';
import Home from './pages/homepage';
import Products from './pages/product';

//main app component, going to test and make sure everything is working here
//(Should be rendering all components here, havent set it up to render compoonents only when needed yet)
function App() {
  return (
    <div>
      <Header title="Product Showcase" />
      <NavBar />
      <main>
        <Home />
        <Products />
      </main>
      <Footer />
    </div>
  );
}

export default App;
