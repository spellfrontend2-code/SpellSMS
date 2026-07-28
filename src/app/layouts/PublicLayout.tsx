import { Outlet } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import NavbarSide from "../../components/layout/NavbarSide";

function PublicLayout() {
  return (
    <>
      {/* <ScrollToTop /> */}
      <div className="min-h-screen flex flex-col">
        {/* Desktop Navbar */}
        <div className="hidden lg:block">
          <Navbar />
        </div>

        {/* Mobile Navbar */}
        <div className="block lg:hidden">
          <NavbarSide />
        </div>

        <main className="flex-1 w-full mx-auto bg-[var(--bg-page)]">
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default PublicLayout;