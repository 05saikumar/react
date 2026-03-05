import axios from "axios";
import { use, useState } from "react";
import api from "../api/axiosClient";

function FindEmployee() {
  const [employee_id, setId] = useState("");
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState("");
  const handleSearch = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      setError("");
      setEmployee(null);
      /*
        const res = await axios.post(
          "http://localhost:3143/employee/id",

            { employee_id },{
            headers: {
              Authorization: `Bearer ${token}`
            } 
            
          }
        );
      */

      const res = await api.post("/employee/id", { employee_id });
      setEmployee(res.data.data);
      setError("");
    } catch (err) {
      if (err.response && err.response.data)
        setError(err.response.data.message);
      else setError("serve error");
      setEmployee(null);
    }
  };
  return (
    <div>
      <h3>find employee</h3>

      {error ? <p style={{ color: "red" }}>{error}</p> : null}

      <form onSubmit={handleSearch}>
        <input
          placeholder="Search emp by id"
          type="number"
          value={employee_id}
          onChange={(e) => setId(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div>
        <table border="1">
          <thead>
            <tr>
              <th>Emp Id</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
            </tr>
          </thead>

          {employee && (
            <tbody>
              <tr>
                <td>{employee.employee_id}</td>
                <td>{employee.first_name}</td>
                <td>{employee.last_name}</td>
                <td>{employee.email}</td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
}
export default FindEmployee;
