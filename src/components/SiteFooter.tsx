import { NavLink } from "react-router-dom"
import { navItems } from "../site"

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-name">Aaryan Verma</p>
          <p className="footer-role">Aspiring Electrical and Computer Engineering student</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <p className="footer-meta">© {year} Aaryan Verma</p>
      </div>
    </footer>
  )
}
