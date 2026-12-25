
import { useState } from "react";
import axios from "axios";

function GetEmployee() {

    const [eid, setEid] = useState("");
    const [employee, setEmployee] = useState(null);

    const getEmployee = () => {

        axios.get(`https://employeemanagementbackend-z4c6.onrender.com/getEmp/${eid}`)
            .then((response) => {

                setEmployee(response.data);

            })
            .catch((error) => {

                console.log(error);
                alert("Employee not found");

            });
    };

    return (

        <div>

            <h2>Get Employee</h2>

            <input
                type="number"
                placeholder="Enter Employee ID"
                value={eid}
                onChange={(event) => setEid(event.target.value)}
            />

            <button onClick={getEmployee}>
                Get Employee
            </button>

            {employee && (

                <div>

                    <h3>Employee Details</h3>

                    <p>ID: {employee.eid}</p>
                    <p>Name: {employee.ename}</p>
                    <p>Salary: {employee.salary}</p>
                    <p>Age: {employee.age}</p>
                    <p>City: {employee.city}</p>
                    <p>State: {employee.state}</p>

                </div>

            )}

        </div>
    );
}

export default GetEmployee;
