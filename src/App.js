import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index_1 from './pages/Index';
import Index_2 from './pages/Index_2';
import Index_3 from './pages/Index_3';
import Index_4 from './pages/Index_4';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route index element={<Index_1 />} />
          <Route path="/Index_2" element={<Index_2 />} />
          <Route path="/Index_3" element={<Index_3 />} />
          <Route path="/Index_4" element={<Index_4 />} />
        </Routes>
      </BrowserRouter>
    </div>

  );
}

export default App;
