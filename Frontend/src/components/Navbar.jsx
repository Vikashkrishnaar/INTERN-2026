import { NavLink } from "react-router-dom"

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/service", label: "Service" },
  { to: "/contact", label: "Contact" },
  { to: "/products", label: "Products" },
]

const Navbar = () => (
  <nav aria-label="Main navigation" className="px-4 pt-4">
    <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 rounded-2xl bg-blue-500 p-4 text-lg text-white">
      {links.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `rounded-lg px-3 py-1 hover:bg-blue-600 ${isActive ? "bg-blue-700" : ""}`
          }
        >
          {label}
        </NavLink>
      ))}
    </div>
  </nav>
)

export default Navbar
