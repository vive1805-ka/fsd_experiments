import { useState } from "react";

function ControlledForm({ addStudent }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addStudent(formData);
        setFormData({ name: "", email: "", course: "" });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
            />
            <br /><br />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
            />
            <br /><br />

            <input
                type="text"
                name="course"
                placeholder="Course"
                value={formData.course}
                onChange={handleChange}
                required
            />
            <br /><br />

            <button type="submit">Register</button>
        </form>
    );
}

export default ControlledForm;