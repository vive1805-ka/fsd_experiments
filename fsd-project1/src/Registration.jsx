import React, { useState, useRef } from "react";
import "./Registration.css";
import Registration from "../../src/Registration";

function App() {
    const [students, setStudents] = useState([]);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        percentage: "",
        department: "",
        course: ""
    });

    const mobileRef = useRef();
    const emailRef = useRef();
    const addressRef = useRef();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const eligibility =
        Number(formData.percentage) >= 60 ? "Eligible" : "Not Eligible";

    const validate = () => {
        let e = {};
        const mobile = mobileRef.current.value;
        const email = emailRef.current.value;
        const address = addressRef.current.value;

        if (!formData.name) e.name = "Name required";
        if (!formData.age) e.age = "Age required";
        if (!formData.gender) e.gender = "Select gender";
        if (formData.percentage === "" || formData.percentage > 100)
            e.percentage = "Enter valid percentage (0-100)";
        if (!formData.department) e.department = "Department required";
        if (eligibility === "Eligible" && !formData.course)
            e.course = "Course required";

        if (!/^\+91[6-9]\d{9}$/.test(mobile))
            e.mobile = "Enter valid mobile number (+91XXXXXXXXXX)";

        if (!/^[\w.-]+@gmail\.com$/.test(email))
            e.email = "Enter valid @gmail.com";

        if (!address) e.address = "Address required";

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = () => {
        setSuccess("");
        if (!validate()) return;

        const newStudent = {
            ...formData,
            eligibility,
            mobile: mobileRef.current.value,
            email: emailRef.current.value,
            address: addressRef.current.value
        };

        setStudents([...students, newStudent]);
        alert("Registration successful!");

        // Reset form
        setFormData({
            name: "",
            age: "",
            gender: "",
            percentage: "",
            department: "",
            course: ""
        });

        mobileRef.current.value = "";
        emailRef.current.value = "";
        addressRef.current.value = "";
    };

    return (
        <div className="container">
            <h1 className="title">Student Registration Form</h1>

            <div className="form-card">
                <h2>Student Details</h2>

                <label>Name</label>
                <input name="name" value={formData.name} onChange={handleChange} />
                <span className="error">{errors.name}</span>

                <label>Age</label>
                <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                />
                <span className="error">{errors.age}</span>

                <label>Gender</label>
                <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
                <span className="error">{errors.gender}</span>

                <label>Percentage</label>
                <input
                    type="number"
                    name="percentage"
                    value={formData.percentage}
                    onChange={handleChange}
                />
                <span className="error">{errors.percentage}</span>

                {formData.percentage && (
                    <p
                        className={
                            eligibility === "Eligible" ? "eligible" : "not-eligible"
                        }
                    >
                        {eligibility}
                    </p>
                )}

                <label>Department</label>
                <input
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                />
                <span className="error">{errors.department}</span>

                <label>Course</label>
                <input
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    disabled={eligibility !== "Eligible"}
                />
                <span className="error">{errors.course}</span>

                <label>Mobile Number</label>
                <input ref={mobileRef} placeholder="+91XXXXXXXXXX" />
                <span className="error">{errors.mobile}</span>

                <label>Email</label>
                <input ref={emailRef} />
                <span className="error">{errors.email}</span>

                <label>Address</label>
                <textarea ref={addressRef}></textarea>
                <span className="error">{errors.address}</span>

                <button onClick={handleSubmit}>Register Student</button>

                {success && <p className="success">{success}</p>}
            </div>

            <StudentTable students={students} />
        </div>
    );
}

function StudentTable({ students }) {
    return (
        <div className="table-section">
            <h2>Registered Students</h2>

            {students.length === 0 ? (
                <p className="no-data">No students registered</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Percentage</th>
                            <th>Eligibility</th>
                            <th>Department</th>
                            <th>Course</th>
                            <th>Mobile</th>
                            <th>Email</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((s, i) => (
                            <tr key={i}>
                                <td>{i + 1}</td>
                                <td>{s.name}</td>
                                <td>{s.age}</td>
                                <td>{s.gender}</td>
                                <td>{s.percentage}</td>
                                <td
                                    style={{
                                        color: s.eligibility === "Eligible" ? "green" : "red",
                                        fontWeight: "bold"
                                    }}
                                >
                                    {s.eligibility}
                                </td>
                                <td>{s.department}</td>
                                <td>{s.course}</td>
                                <td>{s.mobile}</td>
                                <td>{s.email}</td>
                                <td>{s.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default App;