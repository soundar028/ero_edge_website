import { BrowserRouter, Routes, Route } from 'react-router-dom';
import index from "./pages/index";
import blogs from './pages/blogs';
import index_3 from './pages/index_3';
import index_4 from './pages/index_4';
import './App.css';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route index element = {index}/>
      <Route path="/blogs" element= {blogs}/>
      <Route path="/index_3" element= {index_3}/>
      <Route path="/index_4" element= {index_4}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
