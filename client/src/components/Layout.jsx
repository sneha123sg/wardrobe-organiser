import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Leaf,
  LayoutDashboard,
  Shirt,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("rewear-theme") || "light",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("rewear-theme", theme);
  }, [theme]);
  const links = [
    ["/", "Overview", LayoutDashboard],
    ["/wardrobe", "My wardrobe", Shirt],
  ];
  function signOut() {
    logout();
    navigate("/login");
  }
  const toggleTheme = () => setTheme((v) => (v === "light" ? "dark" : "light"));
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <Leaf size={20} />
          </span>
          <span>
            re<span className="brand-light">wear</span>
            <small>WEAR MORE, WASTE LESS</small>
          </span>
        </div>
        <div className="side-label">YOUR SPACE</div>
        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="theme-switcher">
          <div>
            <span className="theme-label">APPEARANCE</span>
            <small>Choose your look</small>
          </div>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </button>
        </div>
        <div className="sidebar-note">
          <Leaf size={17} />
          <p>
            Small choices today.
            <br />
            <b>A lighter footprint tomorrow.</b>
          </p>
        </div>
        <div className="profile">
          <div className="avatar">{user?.name?.[0]?.toUpperCase() || "U"}</div>
          <div className="profile-info">
            <b>{user?.name}</b>
            <small>{user?.email}</small>
          </div>
          <button className="icon-btn" title="Log out" onClick={signOut}>
            <LogOut size={17} />
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="mobile-header">
          <button className="icon-btn" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <span className="brand-mini">
            <Leaf size={18} /> rewear
          </span>
          <button className="icon-btn mobile-theme" onClick={toggleTheme}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
