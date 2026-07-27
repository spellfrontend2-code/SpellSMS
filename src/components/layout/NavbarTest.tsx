import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "../ui/button";
import { NavItems, servicesList } from "../../constants/Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
function NavbarTest()
{
    const navigate = useNavigate();
const [isSidebarOpen, setIsSidebarOpen] = useState(false);
const [isServicesOpen, setIsServicesOpen] = useState(false);

const location = useLocation();
return (
    <><div className="flex items-center justify-between h-[60px] px-4 bg-[var(--bg-header)]">
  <img src={logo} alt="Logo" className="h-10" />

  <button
    onClick={() => setIsSidebarOpen(true)}
    className="text-[var(--text-body)]"
  >
    <Menu size={28} />
  </button>
</div>
{isSidebarOpen && (
  <div
    className="fixed inset-0 bg-black/50 z-40"
    onClick={() => setIsSidebarOpen(false)}
  />
)}
<div
  className={`fixed top-0 left-0 h-screen w-[280px] bg-white shadow-xl z-50 transition-transform duration-300 ${
    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
  {/* Header */}
  <div className="flex items-center justify-between p-5 border-b">
    <img src={logo} alt="" className="h-10" />

    <button onClick={() => setIsSidebarOpen(false)}>
      <X size={24} />
    </button>
  </div>

  {/* Nav Items */}
  <div className="flex flex-col p-4">

    {NavItems.map((item) => (
      <div key={item.name}>
        {item.name === "Services" ? (
          <>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="flex items-center justify-between w-full py-3 font-semibold"
            >
              Services
              <ChevronDown
                size={18}
                className={`transition ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isServicesOpen && (
              <div className="pl-4">
                {servicesList.map((service) => (
                  <p
                    key={service.slug}
                    onClick={() => {
                      navigate(service.path);
                      setIsSidebarOpen(false);
                    }}
                    className={`cursor-pointer py-2 ${
                      location.pathname.startsWith(service.path)
                        ? "text-[var(--color-primary)]"
                        : ""
                    }`}
                  >
                    {service.name}
                  </p>
                ))}
              </div>
            )}
          </>
        ) : (
          <NavLink
            to={item.path}
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `block py-3 font-semibold ${
                isActive
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--text-body)]"
              }`
            }
          >
            {item.name}
          </NavLink>
        )}
      </div>
    ))}

    <Button
      variant="primaryButton"
      className="mt-6 w-full"
    >
      Log In
    </Button>
  </div>
</div>
</>
)
}
export default NavbarTest