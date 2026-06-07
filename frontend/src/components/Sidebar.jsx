import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">PMS</div>

      <ul className="menu">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Projects
          </NavLink>
        </li>
      </ul>
    </div>
  );
}