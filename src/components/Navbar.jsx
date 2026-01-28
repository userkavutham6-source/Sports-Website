import { Link } from "react-router-dom";
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Sports Booking</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/sports">Sports</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/booking">Book Slot</Link></li>
      </ul>
    </nav>
  );
}