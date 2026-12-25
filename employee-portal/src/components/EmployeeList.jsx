
import { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    const getEmployees = () => {

        axios.get("https://employeemanagementbackend-z4c6.onrender.com/getAllEmpDetails")
            .then((response) => {
                setEmployees(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    useEffect(() => {
        getEmployees();
    }, []);

    return (
        <div>

            <h2>All Employees</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Salary</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>State</th>
                    </tr>
                </thead>

                <tbody>

                    {employees.map((employee) => (

                        <tr key={employee.eid}>

                            <td>{employee.eid}</td>
                            <td>{employee.ename}</td>
                            <td>{employee.salary}</td>
                            <td>{employee.age}</td>
                            <td>{employee.city}</td>
                            <td>{employee.state}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default EmployeeList;
