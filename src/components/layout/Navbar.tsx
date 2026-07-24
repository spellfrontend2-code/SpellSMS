import { NavLink } from "react-router-dom";import logo from "../../assets/logo.png";
import { NavItems } from "../../constants/Navbar";
import { Button } from "../ui/button";
function Navbar() {
  return (
    <div className="flex items-end bg-[var(--bg-header)] h-[55px] px-30">
      <div className="flex justify-start items-center w-1/3 ">
        <img src={logo} alt="" className="h-[60%] w-[30%]" />
      </div>
      <div className="flex justify-between h-full w-2/3  ">
        <div className="flex justify-between items-end h-full  w-[80%] px-5    ">
          {NavItems.map((navItem) => (
  <NavLink
    key={navItem.name}
    to={navItem.path}
    className={({ isActive }) =>
      `flex items-end h-full border-b-2 transition-all duration-300 font-bold text-lg ${
        isActive
          ? "border-[var(--color-primary)] text-[var(--color-primary)]"
          : "border-transparent text-[var(--text-body)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
      }`
    }
  >
    {navItem.name}
  </NavLink>
))}
        </div>
        <div className="flex justify-center items-end h-full w-[10%]  px-5 ">
        <Button variant="primaryButton" className="w-[100px]">Log In</Button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
