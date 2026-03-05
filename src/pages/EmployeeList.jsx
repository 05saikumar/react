import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import styles from "../styles/EmployeeList.module.css";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(4);
  const [lastPage, setLastPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEmployees() {
      try {
        setLoading(true);
        const employeeRecords = await getEmployees(page, limit);
        setEmployees(employeeRecords.data.result);
        setLastPage(employeeRecords.data.lastPage);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadEmployees();
  }, [page]);

  if (loading) return <p>Loading.....</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div className={styles.container}>
      <h2>employees</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Emp Id</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Reporting Manager</th>
              <th>Branch</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.employee_id}>
                <td>{emp.employee_id}</td>
                <td>{emp.first_name}</td>
                <td>{emp.last_name}</td>
                <td>{emp.email}</td>
                <td>{emp.department_name}</td>
                <td>{emp.designation_name}</td>
                <td>{emp.reporting_manager}</td>
                <td>{emp.branch_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <br />

      <div className={styles.pagination}>
        {" "}
        <button disabled={page == 1} onClick={() => setPage(page - 1)}>
          --Prev
        </button>
        <span>Page {page}</span>
        <button disabled={page == lastPage} onClick={() => setPage(page + 1)}>
          Next++
        </button>
      </div>
    </div>
  );
}
export default EmployeeList;
