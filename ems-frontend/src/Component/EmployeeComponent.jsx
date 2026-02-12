import React, { useEffect, useState } from 'react'
import {
    createEmployee,
    getEmployee,
    updateEmployee,
    listEmployees   // ✅ FIXED
} from '../Services/EmployeeService'
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeComponent = () => {

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [employeeList, setEmployeeList] = useState([])

    const { id } = useParams()
    const navigate = useNavigate()

    const [errors, setErrors] = useState({})

    // 🔹 Load employee for Update
    useEffect(() => {
        if (id) {
            getEmployee(id)
                .then(res => {
                    setFirstName(res.data.firstName)
                    setLastName(res.data.lastName)
                    setEmail(res.data.email)
                })
                .catch(err => console.error(err))
        }
    }, [id])

    // 🔹 Load all employees (Duplicate Email check)
    useEffect(() => {
        listEmployees()
            .then(res => setEmployeeList(res.data))
            .catch(err => console.error(err))
    }, [])

    // ❌ Cancel with popup
    function handleCancel() {
        const confirmCancel = window.confirm("Are you sure you want to cancel?")
        if (confirmCancel) {
            navigate('/employees')
        }
    }

    // ✅ Save / Update
    function saveOrUpdateEmployee(e) {
        e.preventDefault()

        if (!validateForm()) return

        const employee = { firstName, lastName, email }

        const confirmSave = window.confirm(
            id
                ? "Are you sure you want to update this employee?"
                : "Are you sure you want to add this employee?"
        )

        if (!confirmSave) return

        if (id) {
            updateEmployee(id, employee)
                .then(() => navigate('/employees'))
                .catch(err => console.error(err))
        } else {
            createEmployee(employee)
                .then(() => navigate('/employees'))
                .catch(err => console.error(err))
        }
    }

    // ✅ Validation
    function validateForm() {
        let valid = true
        const errorsCopy = {}

        // First Name
        if (!firstName.trim()) {
            errorsCopy.firstName = "First name is required"
            valid = false
        } else if (firstName.length > 15) {
            errorsCopy.firstName = "Max 15 characters allowed"
            valid = false
        }

        // Last Name
        if (!lastName.trim()) {
            errorsCopy.lastName = "Last name is required"
            valid = false
        } else if (lastName.length > 15) {
            errorsCopy.lastName = "Max 15 characters allowed"
            valid = false
        }

        // Email
        if (!email.trim()) {
            errorsCopy.email = "Email is required"
            valid = false
        } else if (email.length > 25) {
            errorsCopy.email = "Max 25 characters allowed"
            valid = false
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errorsCopy.email = "Invalid email format"
            valid = false
        } else {
            // 🚫 Duplicate Email check
            const duplicate = employeeList.find(
                emp =>
                    emp.email === email &&
                    emp.id !== Number(id)
            )

            if (duplicate) {
                errorsCopy.email = "Email already exists"
                valid = false
            }
        }

        setErrors(errorsCopy)
        return valid
    }

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-center">
                <div className="card shadow" style={{ width: "600px", marginTop: 150 }}>
                    <div className="card-body">

                        <h2 className="text-center mb-4">
                            {id ? "Update Employee" : "Add Employee"}
                        </h2>

                        <form>

                            {/* First Name */}
                            <div className="mb-3">
                                <label>
                                    First Name <span className="text-danger">*</span>
                                </label>
                                <input
                                    maxLength="15"
                                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                                <div className="invalid-feedback">{errors.firstName}</div>
                            </div>

                            {/* Last Name */}
                            <div className="mb-3">
                                <label>
                                    Last Name <span className="text-danger">*</span>
                                </label>
                                <input
                                    maxLength="15"
                                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                                <div className="invalid-feedback">{errors.lastName}</div>
                            </div>

                            {/* Email */}
                            <div className="mb-4">
                                <label>
                                    Email <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="email"
                                    maxLength="25"
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <div className="invalid-feedback">{errors.email}</div>
                            </div>

                            {/* Buttons */}
                            <div className="d-flex gap-2">
                                <button
                                    type="submit"
                                    className="btn btn-success w-50"
                                    onClick={saveOrUpdateEmployee}
                                >
                                    Save
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-secondary w-50"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmployeeComponent
