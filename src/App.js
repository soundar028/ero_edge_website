import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Custom_soft from './pages/Custom_soft';
import Home from './pages/Home';
import Set_us from './pages/Set_us';
import UX_service from './pages/UX_service';
import Web_and_App from './pages/Web_and_App';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Careers" element={<Careers />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Custom_soft" element={<Custom_soft />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Set_us" element={<Set_us />} />
          <Route path="/UX_service" element={<UX_service />} /> 
          <Route path="/Web_and_App" element={<Web_and_App />} />
        </Routes>
      </BrowserRouter>
    </div>

  );
}

export default App;
