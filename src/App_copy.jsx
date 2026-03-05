import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import EmployeeList from "./pages/EmployeeList";
import Home from "./pages/Home";
import EmpNavbar from "./components/Navbar";
import FindEmployee from "./pages/FindEmployee";
import Logout from "./pages/Logout";
import Login from "./pages/Login"
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const token = localStorage.getItem("token")
  return (
    <div>
      {/* <Header title="dashboard" /> */}
      {/* <Users /> */}
      {/* <Counter /> */}
      {/* <Form /> */}
      {/* <EmployeeList/> */}
   
      {
       <BrowserRouter>
        {token && <EmpNavbar /> }
        {/* {token && <EmpNavbar /> } */}
        <Routes>
          <Route path="/" element={<Login />} />

            <Route element={<ProtectedRoute/>}>

              <Route path="/home" element={<Home />} />
              <Route path="/employees" element={<EmployeeList />} />
              <Route path="/find-emp-id" element={<FindEmployee />} />
              <Route path="/logout" element={<Logout />} />

            </Route>

        </Routes>
      </BrowserRouter>
      }
    </div>
  );
}



export default App;
