import { Outlet } from "react-router-dom";
import EmpNavbar from "../components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

function MainLayout() {
  return (
    <div>
      <header>
        <EmpNavbar />
      </header>

      <main className="container-fluid mt-5 pt-3">
        <Outlet />
      </main>

      <footer className="container mt-5">
        <p className="text-center">testing layout and react components</p>
      </footer>
    </div>
  );
}

export default MainLayout;
