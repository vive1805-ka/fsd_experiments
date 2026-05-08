import { useRef } from "react";

function UncontrolledForm({ addStudent }) {
    const nameRef = useRef();
    const emailRef = useRef();
    const courseRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        const student = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            course: courseRef.current.value
        };

        addStudent(student);
        e.target.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" ref={nameRef} required />
            <br /><br />

            <input type="email" placeholder="Email" ref={emailRef} required />
            <br /><br />

            <input type="text" placeholder="Course" ref={courseRef} required />
            <br /><br />

            <button type="submit">Register</button>
        </form>
    );
}

export default UncontrolledForm;