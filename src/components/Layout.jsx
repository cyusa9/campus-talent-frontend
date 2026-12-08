import { Link, NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="nav-brand">
            Campus<span>Talent</span>
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/students" className="nav-link">
              Students
            </NavLink>
            <NavLink to="/recruiters" className="nav-link">
              Recruiters
            </NavLink>
            <NavLink to="/skills" className="nav-link">
              Skills
            </NavLink>
            <NavLink to="/opportunities" className="nav-link">
              Opportunities
            </NavLink>
            <NavLink to="/applications" className="nav-link">
              Applications
            </NavLink>
          </nav>

          <Link to="/applications/new" className="nav-cta-pill">
            + New Application
          </Link>
        </div>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}
