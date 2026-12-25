import  { useState } from "react";

import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";
import GetEmployee from "./components/GetEmployee";
import UpdateEmployee from "./components/UpdateEmployee";
import DeleteEmployee from "./components/DeleteEmployee";

function App() {

    const [page, setPage] = useState("list");

    const showPage = () => {

        if (page === "create") {
            return <CreateEmployee />;
        }

        if (page === "get") {
            return <GetEmployee />;
        }

        if (page === "update") {
            return <UpdateEmployee />;
        }

        if (page === "delete") {
            return <DeleteEmployee />;
        }

        return <EmployeeList />;
    };

    return (

        <div>

            <h1>Employee Portal</h1>

            <button onClick={() => setPage("list")}>
                Home
            </button>

            <button onClick={() => setPage("create")}>
                Create
            </button>

            <button onClick={() => setPage("get")}>
                Get Employee
            </button>

            <button onClick={() => setPage("update")}>
                Update
            </button>

            <button onClick={() => setPage("delete")}>
                Delete
            </button>

            <hr />

            {showPage()}

        </div>
    );
}

export default App;