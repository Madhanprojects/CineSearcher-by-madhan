import { Typography } from "neetoui";
import { NavLink } from "react-router-dom";

export const NavItem = ({ to, label, exact = false }) => (
  <NavLink
    activeClassName="text-blue-600"
    className="text-black"
    exact={exact}
    to={to}
  >
    <Typography component="span" style="body" weight="bold">
      {label}
    </Typography>
  </NavLink>
);

export default NavItem;
