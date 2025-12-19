import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/footer/Footer";
import CustomNavbar from "./components/navbar/Navbar";
import About from "./components/pages/about/About";
import Contact from "./components/pages/contact/ContactForm";
import Home from "./components/pages/home/Home";
function App() {
  return (
    <BrowserRouter>
      <CustomNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
