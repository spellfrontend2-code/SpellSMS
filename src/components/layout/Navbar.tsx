import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import { NavItems, servicesList } from "../../constants/Navbar";
import { Button } from "../ui/button";
function Navbar() {
  const navigate=useNavigate()
  return (
    <div className="flex justify-between items-end bg-[var(--bg-header)] h-[55px] px-10  md:px-20 lg:px-50">
           <div className="flex items-center h-full w-[20%]">
        <img
          src={logo}
          alt="Logo"
          className="h-10 w-auto object-contain cursor-pointer"
          onClick={() => navigate("/")}
        />
      </div>
      <div className="flex justify-between h-full w-[80%] ">
        <div className="flex justify-between items-end h-full w-[80%] px-5">
          {NavItems.map((navItem) => (
            <div
              key={navItem.name}
              className="relative h-full group flex items-end"
            >
              <NavLink
                to={navItem.path}
                className={({ isActive }) =>
                  `flex items-end h-full border-b-2 transition-all duration-300 font-bold text-lg ${
                    isActive
                      ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                      : "border-transparent text-[var(--text-body)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  }`
                }
              >
                <p>{navItem.name}</p>
              </NavLink>

              {navItem.name === "Services" && (
  <div className="absolute top-full left-0 pt-2 hidden group-hover:block z-50">
    <div className="min-w-[220px] rounded-md bg-white shadow-lg border">
      {servicesList.map((service) => {
        const isActive = location.pathname.startsWith(service.path);

        return (
          <p
            key={service.slug}
            className={`cursor-pointer p-2 text-sm transition ${
              isActive
                ? "text-[var(--color-primary)] bg-[var(--bg-card)]"
                : "text-[var(--text-body)] hover:text-[var(--color-primary)] hover:bg-[var(--bg-card)]"
            }`}
            onClick={() => navigate(service.path)}
          >
            {service.name}
          </p>
        );
      })}
    </div>
  </div>
)}
            </div>
          ))}
        </div>
        <div className="flex justify-center items-end h-full w-[10%]  px-5 ">
          <Button variant="primaryButton" className="w-[100px] p-5">
            Log In
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
