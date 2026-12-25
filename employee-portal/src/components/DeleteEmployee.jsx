
import { useState } from "react";
import axios from "axios";

function DeleteEmployee() {

    const [eid, setEid] = useState("");

    const deleteEmployee = () => {

        if (window.confirm("Are you sure you want to delete?")) {

            axios.delete(
                `https://employeemanagementbackend-z4c6.onrender.com/deleteEmp/${eid}`
            )
            .then((response) => {

                alert(response.data);

                setEid("");

            })
            .catch((error) => {

                console.log(error);
                alert("Employee not found");

            });

        }
    };

    return (

        <div>

            <h2>Delete Employee</h2>

            <input
                type="number"
                placeholder="Enter Employee ID"
                value={eid}
                onChange={(event) => setEid(event.target.value)}
            />

            <button onClick={deleteEmployee}>
                Delete Employee
            </button>

        </div>
    );
}

export default DeleteEmployee;
