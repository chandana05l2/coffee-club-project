import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import Testimonial from "./pages/Testimonial";
import Pagenotfound from "./pages/Pagenotfound";
import OrderPage from "./pages/OrderPage";
import Crud from "./pages/Crud";


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="*" element={<Pagenotfound />} />
          <Route path="/Crud" element={<Crud/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/testimonials" element={<Testimonial />} />


        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
