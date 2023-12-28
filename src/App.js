import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Index_2 from './pages/Index_2';
import Index_3 from './pages/Index_3';
import Index_4 from './pages/Index_4';
import About from './pages/About';
import Agency_services from './pages/Agency_services';
import Blog_details from './pages/Blog_details';
import Blog_standard from './pages/Blog_standard';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Marketing_services from './pages/Marketing_services';
import Portfolio_2 from './pages/Portfolio_2';
import Portfolio_details from './pages/Portfolio_details';
import Portfolio from './pages/Portfolio';
import Pricing from './pages/Pricing';
import Service_details from './pages/Service_details';
import Shop_details from './pages/Shop_details';
import Shop from './pages/Shop';
import Team_details from './pages/Team_details';
import Team from './pages/Team';



function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route index element={<Index />} />
          <Route path="/Index" element={<Index />} />
          <Route path="/Index_2" element={<Index_2 />} />
          <Route path="/Index_3" element={<Index_3 />} />
          <Route path="/Index_4" element={<Index_4 />} />
          <Route path="/About" element={<About />} />
          <Route path="/Agency_services" element={<Agency_services />} />
          <Route path="/Blog_details" element={<Blog_details />} />
          <Route path="/Blog_standard" element={<Blog_standard />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Faq" element={<Faq />} />
          <Route path="/Marketing_services" element={<Marketing_services />} />
          <Route path="/Portfolio_2" element={<Portfolio_2 />} />
          <Route path="/Portfolio_details" element={<Portfolio_details />} />
          <Route path="/Portfolio" element={<Portfolio />} />
          <Route path="/Pricing" element={<Pricing />} />
          <Route path="/Service_details" element={<Service_details />} />
          <Route path="/Shop_details" element={<Shop_details />} />
          <Route path="/Shop" element={<Shop />} />
          <Route path="/Team_details" element={<Team_details />} />
          <Route path="/Team" element={<Team />} />
        </Routes>
      </BrowserRouter>
    </div>

  );
}

export default App;
