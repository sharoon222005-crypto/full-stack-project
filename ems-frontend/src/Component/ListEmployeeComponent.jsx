import React, { useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "../Services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOrder, setSortOrder] = useState("asc"); // NEW

    const recordsPerPage = 10;
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    function getAllEmployees() {
        listEmployees()
            .then((response) => setEmployees(response.data))
            .catch((error) => console.error(error));
    }

    function addNewEmployee() {
        navigate("/add-employee");
    }

    function updateEmployee(id) {
        navigate(`/update-employee/${id}`);
    }

    function removeEmployee(id) {
        if (window.confirm("Delete this employee?")) {
            deleteEmployee(id)
                .then(() => getAllEmployees())
                .catch((error) => console.error(error));
        }
    }

    // 🔎 SEARCH
    const filteredEmployees = employees.filter((emp) =>
        emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 🔽 SORTING BY FIRST NAME
    const sortedEmployees = [...filteredEmployees].sort((a, b) => {
        if (sortOrder === "asc") {
            return a.firstName.localeCompare(b.firstName);
        } else {
            return b.firstName.localeCompare(a.firstName);
        }
    });

    function toggleSort() {
        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    }

    // 📄 PAGINATION
    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentEmployees = sortedEmployees.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(sortedEmployees.length / recordsPerPage);

    return (
        <div className="container">
            <h2 className="text-center" style={{ marginTop: "80px", marginBottom: "30px" }}>
    List Of Employees
</h2>


            {/* TOP BAR */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <button className="btn btn-primary" onClick={addNewEmployee}>
                    Add Employee
                </button>

                {/* SEARCH BAR */}
                <div className="input-group" style={{ width: "300px" }}>
                    <span className="input-group-text bg-white">🔍</span>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search name or email"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            {/* TABLE */}
            <table className="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>Employee Id</th>

                        {/* SORTABLE COLUMN */}
                        <th
                            style={{ cursor: "pointer" }}
                            onClick={toggleSort}
                        >
                            Employee First Name
                            {sortOrder === "asc" ? " 🔼" : " 🔽"}
                        </th>

                        <th>Employee Last Name</th>
                        <th>Employee Email</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {currentEmployees.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="text-center text-danger">
                                No records found
                            </td>
                        </tr>
                    ) : (
                        currentEmployees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>
                                <td className="d-flex gap-2">
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => updateEmployee(employee.id)}
                                    >
                                        Update
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() => removeEmployee(employee.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* PAGINATION */}
            <div className="d-flex justify-content-center mt-3">
                <ul className="pagination">
                    <li className={`page-item ${currentPage === 1 && "disabled"}`}>
                        <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                            Previous
                        </button>
                    </li>

                    {[...Array(totalPages)].map((_, i) => (
                        <li
                            key={i}
                            className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                        >
                            <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                                {i + 1}
                            </button>
                        </li>
                    ))}

                    <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
                        <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                            Next
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default ListEmployeeComponent;
