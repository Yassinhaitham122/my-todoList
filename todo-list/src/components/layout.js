import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

function Layout() {
  const location = useLocation();

  return (
    <>
      <header className="navbar">
        <h1 className="logo">📝 To-Do App</h1>
        <nav>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
          >
            To-Do List
          </Link>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">
        © 2025 Yassin’s To-Do App
      </footer>
    </>
  );
}

export default Layout;
