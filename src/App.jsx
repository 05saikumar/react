import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import EmployeeList from "./pages/EmployeeList";
import Home from "./pages/Home";
import EmpNavbar from "./components/Navbar";

function App() {
  return (
    <div>
      {/* <Header title="dashboard" /> */}
      {/* <Users /> */}
      {/* <Counter /> */}
      {/* <Form /> */}
      {/* <EmployeeList/> */}

      <BrowserRouter>
        <EmpNavbar />
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/employees" element={<EmployeeList/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
