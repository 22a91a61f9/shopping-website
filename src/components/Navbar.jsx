import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">ShopEase</div>
      <ul className="nav-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/products">Men</NavLink></li>
        <li><NavLink to="/products">Women</NavLink></li>
        <li><NavLink to="/products">Kids</NavLink></li>
        <li><NavLink to="/products">Beauty</NavLink></li>
        <li><NavLink to="/checkout">Cart 🛒</NavLink></li>
      </ul>
    </nav>
  );
}
