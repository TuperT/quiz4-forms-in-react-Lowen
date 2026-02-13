import { useState } from "react";

const AdvancedRegistrationForm = () => {
    const [termsInfo, setTermsInfo] = useState(false);
    const [submittedData, setSubmittedData] = useState(null);

    const [dataForm, setDataForm] = useState({
        fullName: "",
        email: "",
        age: "",
        password: "",
        confirmPassword: "",
        gender: "Male",
        role: "Student",
        studentId: "",
        terms: false,
    });

    const [error, setError] = useState({
        fullName: "",
        email: "",
        age: "",
        password: "",
        confirmPassword: "",
        gender: "",
        role: "",
        studentId: "",
        terms: ""
    });

    function handleChange(event) {
        const { name, value, type, checked } = event.target;
        setDataForm((prevDataForm) => ({
            ...prevDataForm,
            [name]: type === "checkbox" ? checked : value,
        }));

        if(name === "fullName" && value.length < 3) {
            setError((prevError) => ({
                ...prevError,
                fullName: "Full Name must be at least 3 characters long.",
            }));
        } else if(name === "email" && !/\S+@\S+\.\S+/.test(value)) {
            setError((prevError) => ({
                ...prevError,
                email: "Please enter a valid email address.",
            }));
        } else if(name === "age" && (isNaN(value) || value < 18)) {
            setError((prevError) => ({
                ...prevError,
                age: "You must be at least 18 years old.",
            }));
        } else if(name === "password" && value.length < 6) {
            setError((prevError) => ({
                ...prevError,
                password: "Password must be at least 6 characters long.",
            }));
        } else if(name === "confirmPassword" && value !== dataForm.password) {
            setError((prevError) => ({
                ...prevError,
                confirmPassword: "Passwords do not match.",
            }));
        } else if (name === "role" && value === "Student" && (!dataForm.studentId || dataForm.studentId.trim() === "")) {
            setError((prevError) => ({
                ...prevError,
                studentId: "Student ID is required for students.",
            }));
        } else if (name === "studentId" && dataForm.role !== "Student" && value.trim() !== "") {
            setError((prevError) => ({
                ...prevError,
                studentId: "Only students who has a Student ID.",
            }));
        } else if (name === "studentId" && dataForm.role === "Student" && value.trim() === "") {
            setError((prevError) => ({
                ...prevError,
                studentId: "Student ID is required for students.",
            }));
        } else {
            setError((prevError) => ({
                ...prevError,
                [name]: "",
            }));
        }
    }

    function handleSubmit(event) {
        event.preventDefault();
        
        if(Object.values(error).some((err) => err !== "")) {
            alert("Please fix the errors in the form before submitting.");
        }  else if(!dataForm.terms) {
            setError((prevError) => ({
                ...prevError,
                terms: "You must agree to the terms and conditions.",
            }));
        } else if(dataForm.role === "Student" && (!dataForm.studentId || dataForm.studentId.trim() === "")) {
            setError((prevError) => ({
                ...prevError,
                studentId: "Student ID is required for students.",
            }));
        } else if(dataForm.role !== "Student" && dataForm.studentId.trim() !== "") {
            setError((prevError) => ({
                ...prevError,
                studentId: "Only students who has a Student ID.",
            }));
        } else if(dataForm.password !== dataForm.confirmPassword) {
            setError((prevError) => ({
                ...prevError,
                confirmPassword: "Passwords do not match.",
            }));
        } else if(!dataForm.fullName) {
            setError((prevError) => ({
                ...prevError,
                fullName: "Full Name is required.",
            }));
        } else if(!dataForm.email) {
            setError((prevError) => ({
                ...prevError,
                email: "Email is required.",
            }));
        } else if(!dataForm.age) {
            setError((prevError) => ({
                ...prevError,
                age: "Age is required.",
            }));
        } else if(!dataForm.password) {
            setError((prevError) => ({
                ...prevError,
                password: "Password is required.",
            }));
        } else if(!dataForm.confirmPassword) {
            setError((prevError) => ({
                ...prevError,
                confirmPassword: "Please confirm your password.",
            }));
        } else {
            setSubmittedData(dataForm);
            
            setDataForm({
                fullName: "",
                email: "",
                age: "",
                password: "",
                confirmPassword: "",
                gender: "Male",
                role: "Student",
                studentId: "",
                terms: false,
            });
            setError({
                fullName: "",
                email: "",
                age: "",
                password: "",
                confirmPassword: "",
                gender: "",
                role: "",
                studentId: "",
                terms: ""
            });
        }
    }

    return(
        <>
        <div id="form-container">
            <h2>Registration Form</h2>
            <hr />

            <form>
                <div id="first-title">
                    <p>Basic Info</p>
                </div>
                <div id="full-name">
                    <label htmlFor="full-name-input">Full Name</label> <br />

                    <input 
                    type="text" 
                    id="full-name-input" 
                    name="fullName" 
                    placeholder="Enter your full name" 
                    value={dataForm.fullName}
                    onChange={handleChange} />

                    <p id="error">{error.fullName}</p>
                </div>

                <div id="email">
                    <label htmlFor="email-input">Email</label> <br />

                    <input 
                    type="email" 
                    id="email-input" 
                    name="email" 
                    placeholder="Enter your email" 
                    value={dataForm.email}
                    onChange={handleChange} />

                    <p id="error">{error.email}</p>
                </div>

                <div id="age">
                    <label htmlFor="age-input">Age</label> <br />

                    <input 
                    type="number" 
                    id="age-input" 
                    name="age" 
                    placeholder="Enter your age" 
                    value={dataForm.age}
                    onChange={handleChange} />

                    <p id="error">{error.age}</p>
                </div>

                <div id="second-title">
                    <p>Account Info</p>
                </div>
                <div id="password-form">
                    <div id="password">
                        <label htmlFor="password-input">Password</label> <br />

                        <input 
                        type="password" 
                        id="password-input" 
                        name="password" 
                        placeholder="Enter your password" 
                        value={dataForm.password}
                        onChange={handleChange} />

                        <p id="error">{error.password}</p>
                    </div>

                    <div id="confirm-password">
                        <label htmlFor="confirm-password-input">Confirm Password</label> <br />
                        <input 
                        type="password" 
                        id="confirm-password-input" 
                        name="confirmPassword" 
                        placeholder="Confirm your password" 
                        value={dataForm.confirmPassword}
                        onChange={handleChange} />

                        <p id="error">{error.confirmPassword}</p>
                    </div>
                </div>

                <div id="third-title">
                    <p>Profile Info</p>
                </div>
                <div id="profile-form">
                    <div id="gender">
                        <label>Gender</label> <br />

                        <input 
                        type="radio" 
                        name="gender" 
                        id="male" 
                        value="Male" 
                        checked={dataForm.gender === "Male"} 
                        onChange={handleChange} />

                        <label htmlFor="male">Male</label>

                        <input 
                        type="radio" 
                        name="gender" 
                        id="female" 
                        value="Female" 
                        checked={dataForm.gender === "Female"} 
                        onChange={handleChange} />

                        <label htmlFor="female">Female</label>
                        <p id="error">{error.gender}</p>
                    </div>

                    <div id="role">
                        <label htmlFor="role-select">Role</label> <br />
                        <select id="role-select" name="role" value={dataForm.role} onChange={handleChange}>
                            <option value="Student">Student</option>
                            <option value="Teacher">Teacher</option>
                            <option value="Admin">Admin</option>
                        </select> <br />

                        <input 
                        type="text" 
                        name="studentId" 
                        id="student-id-input" 
                        placeholder="Student ID" 
                        value={dataForm.studentId}
                        onChange={handleChange} />

                        <p id="error">{error.studentId}</p>
                    </div>
                </div>

                <div id="fourth-title">
                    <p>Terms</p>
                </div>
                <div id="terms">
                    <input 
                    type="checkbox"
                    id="terms-checkbox"
                    name="terms"
                    checked={dataForm.terms}
                    onChange={handleChange}
                    />


                    <label htmlFor="terms-checkbox">I agree to the <span onClick={() => setTermsInfo(true)}>terms and conditions</span></label>
                    <p id="error">{error.terms}</p>
                </div>
                {termsInfo && (
                    <div id="terms-info">
                        <h3>Terms and Conditions</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio. Proin quis tortor orci. Etiam at risus et justo dignissim congue. Donec congue lacinia dui, a porttitor lectus condimentum laoreet. Nunc eu ullamcorper orci. Quisque eget odio ac lectus vestibulum faucibus eget in metus. In pellentesque faucibus vestibulum. Nulla at nulla justo, eget luctus tortor. Nulla facilisi. Duis aliquet egestas purus in blandit.</p>
                        <button onClick={() => setTermsInfo(false)}>Close</button>
                    </div>
                )}
                <hr />
                <button type="submit" id="submit-btn" onClick={handleSubmit}>Register</button>
            </form>
        </div>

        {submittedData && (
            <div id="sumarry-container">
                <div id="fifth-title">
                    <p>Registration Sumarry</p>
                </div>
                <div id="data">
                    <p>Full Name: {submittedData.fullName}</p>
                    <p>Email: {submittedData.email}</p>
                    <p>Age: {submittedData.age}</p>
                    <p>Gender: {submittedData.gender}</p>
                    <p>Role: {submittedData.role}</p>
                    <p>Student ID: {submittedData.studentId}</p>
                    <p>Accepted Terms: {submittedData.terms ? "Yes" : "No"}</p>
                </div>
            </div>
        )}
        </>
    )
}

export default AdvancedRegistrationForm;