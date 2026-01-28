import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Sports from "./pages/Sports";
import Login from "./pages/Login";
import SlotBooking from "./pages/SlotBooking";
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/login" element={<Login />} />
        <Route path="/booking" element={<SlotBooking />} />
      </Routes>
    </Router>
  );
}