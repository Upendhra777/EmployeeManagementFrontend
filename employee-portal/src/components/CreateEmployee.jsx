
import { useState } from "react";
import axios from "axios";

function CreateEmployee() {

    const [employee, setEmployee] = useState({
        ename: "",
        salary: "",
        age: "",
        city: "",
        state: ""
    });

    const handleChange = (event) => {

        setEmployee({
            ...employee,
            [event.target.name]: event.target.value
        });

    };

    const createEmployee = (event) => {

        event.preventDefault();

        axios.post(
            "https://employeemanagementbackend-z4c6.onrender.com/createEmp",
            employee
        )
        .then((response) => {

            alert("Employee created successfully!");

            console.log(response.data);

            setEmployee({
                ename: "",
                salary: "",
                age: "",
                city: "",
                state: ""
            });

        })
        .catch((error) => {
            console.log(error);
            alert("Employee creation failed");
        });
    };

    return (

        <div>

            <h2>Create Employee</h2>

            <form onSubmit={createEmployee}>

                <input
                    type="text"
                    name="ename"
                    placeholder="Enter Name"
                    value={employee.ename}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="salary"
                    placeholder="Enter Salary"
                    value={employee.salary}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    value={employee.age}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="city"
                    placeholder="Enter City"
                    value={employee.city}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="state"
                    placeholder="Enter State"
                    value={employee.state}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Create Employee
                </button>

            </form>

        </div>
    );
}

export default CreateEmployee;
