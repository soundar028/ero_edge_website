import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './pages/About';
import AI from './pages/AI';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Digital from './pages/Digital';
import Home from './pages/Home';
import ML from './pages/ML';
import Mobile_app from './pages/Mobile_app';
import Software from './pages/Software';
import Web_app from './pages/Web_app';
import Privacy from './pages/Privacy';







function App() {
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
          <Route path="/Mobile_app" element={<Mobile_app />} />
          <Route path="/Privacy" element={<Privacy />} />
          <Route path="/Software" element={<Software />} />
          <Route path="/Web_app" element={<Web_app />} />
        </Routes>
      </BrowserRouter>
    </div>

  );
}

export default App;
