import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Design from "../pages/Design";
import PR from "../pages/PR";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Design />} />
        <Route path="/pr" element={<PR />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
