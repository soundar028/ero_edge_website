import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';

// Import your page components
import About from './pages/About';
import AI from './pages/AI';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Digital from './pages/Digital';
import Home from './pages/Home';
import ML from './pages/ML';
import Mobile from './pages/Mobile';
import Software from './pages/Software';
import Web from './pages/Web';
import Privacy from './pages/Privacy';

function App() {
  useEffect(() => {
    const handleRouteChange = () => {
      // Get the current route pathname
      const currentPath = window.location.pathname;

      // Set the dynamic title based on the current route
      document.title = getTitleFromPath(currentPath);
    };

    // Attach the route change listener
    window.addEventListener('popstate', handleRouteChange);

    // Set the initial title when the component mounts
    document.title = getTitleFromPath(window.location.pathname);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const getTitleFromPath = (path) => {
    switch (path) {
      case '/About':
        return 'About Us | Ero Edge Technologies';
      case '/AI':
        return 'Artificial Intelligence | Ero Edge Technologies';
      case '/Careers':
        return 'Careers | Ero Edge Technologies';
      case '/Contact':
        return 'Contact Us | Ero Edge Technologies';
      case '/Digital':
        return 'Digital Marketing | Ero Edge Technologies';
      case '/Home':
        return 'Your Catchy Home Page Title | Ero Edge Technologies';
      case '/ML':
        return 'Machine Learning | Ero Edge Technologies';
      case '/Mobile':
        return 'Mobile Application Development | Ero Edge Technologies';
      case '/Privacy':
        return 'Privacy Policy | Ero Edge Technologies';
      case '/Software':
        return 'Software Development | Ero Edge Technologies';
      case '/Web':
        return 'Web Application Development | Ero Edge Technologies';
      default:
        return 'Default Title | Ero Edge Technologies';
    }
  };

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/AI" element={<AI />} />
          <Route path="/Careers" element={<Careers />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Digital" element={<Digital />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/ML" element={<ML />} />
          <Route path="/Mobile" element={<Mobile />} />
          <Route path="/Privacy" element={<Privacy />} />
          <Route path="/Software" element={<Software />} />
          <Route path="/Web" element={<Web />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;