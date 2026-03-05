import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Home from "../pages/Home";
import EmployeeList from "../pages/EmployeeList";
import FindEmployee from "../pages/FindEmployee";
import Logout from "../pages/Logout";

import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* login */}
      {/* <Route element={<AuthLayout />}> */}
      {/* <Route path="/" element={<Login />} /> */}
      {/* </Route> */}

      <Route path="/" element={<Login />} />
      

      {/* protected  */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/find-employee" element={<FindEmployee />} />
          <Route path="/logout" element={<Logout />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
