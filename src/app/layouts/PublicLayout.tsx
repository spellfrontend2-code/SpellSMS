import { Outlet } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

function PublicLayout() {
  return (
    <>
      {/* <ScrollToTop /> */}
      <div className="min-h-screen  flex flex-col">
        <Navbar/>

        <main className="flex-1  w-full mx-auto bg-[var(--bg-page)]">
          <Outlet />
        </main>

        {/* <Footer /> */}
      </div>
    </>
  );
}

export default PublicLayout;
