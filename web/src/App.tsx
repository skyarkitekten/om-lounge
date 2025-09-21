import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import About from "./pages/About";

// Future: extract Layout component if additional wrappers or context boundaries appear.
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        {/* TODO: Introduce dedicated 404 / NotFound component */}
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="mt-16 py-10 border-t text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Om Lounge
      </footer>
    </BrowserRouter>
  );
}

