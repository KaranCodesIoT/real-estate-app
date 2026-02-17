import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/professionals?search=${query}`);
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar px-4">
      <Link className="navbar-brand fw-bold brand-logo" to="/">
        INFRALINK
      </Link>

      {/* SEARCH BAR */}
      <form className="search-form mx-auto" onSubmit={handleSearch}>
        <input
          className="search-input"
          placeholder="Search professionals, services..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      {/* RIGHT MENU */}
      <div className="d-flex gap-3">
        <Link className="nav-link text-white" to="/services">
          Services
        </Link>

        <Link className="btn btn-outline-light" to="/login">
          Login
        </Link>

        <Link className="btn register-btn" to="/register">
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
