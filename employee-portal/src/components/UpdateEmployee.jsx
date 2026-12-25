
import { useState } from "react";
import axios from "axios";

function UpdateEmployee() {

    const [eid, setEid] = useState("");

    const [employee, setEmployee] = useState({
        ename: "",
        salary: "",
        age: "",
        city: "",
        state: ""
    });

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

    const handleChange = (event) => {

        setEmployee({
            ...employee,
            [event.target.name]: event.target.value
        });

    };

    const updateEmployee = () => {

        axios.put(
            `https://employeemanagementbackend-z4c6.onrender.com/updateEmp/${eid}`,
            employee
        )
        .then((response) => {

            alert("Employee updated successfully!");

            console.log(response.data);

        })
        .catch((error) => {

            console.log(error);
            alert("Update failed");

        });
    };

    return (

        <div>

            <h2>Update Employee</h2>

            <input
                type="number"
                placeholder="Enter Employee ID"
                value={eid}
                onChange={(event) => setEid(event.target.value)}
            />

            <button onClick={getEmployee}>
                Get Employee
            </button>

            <br /><br />

            <input
                type="text"
                name="ename"
                placeholder="Name"
                value={employee.ename}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={employee.salary}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="age"
                placeholder="Age"
                value={employee.age}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="text"
                name="city"
                placeholder="City"
                value={employee.city}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="text"
                name="state"
                placeholder="State"
                value={employee.state}
                onChange={handleChange}
            />

            <br /><br />

            <button onClick={updateEmployee}>
                Update Employee
            </button>

        </div>
    );
}

export default UpdateEmployee;
