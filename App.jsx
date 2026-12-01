
import React, { useState } from "react";
import "./App.css";

function StudentCard(props) {

    const [status, setStatus] = useState("Absent");
    const [marks, setMarks] = useState(0);

    function toggleStatus() {
        setStatus(status === "Absent" ? "Present" : "Absent");
    }

    return (
        <div className="card">

            <h2>{props.name}</h2>
            <p>Roll No: {props.rollNo}</p>
            <p>Course: {props.course}</p>

            <p style={{color: status === "Present" ? "green" : "red"}}>
                Status: {status}
            </p>

            <button onClick={toggleStatus}>
                Toggle Attendance
            </button>

            <h3>Marks: {marks}</h3>

            <button onClick={() => setMarks(marks + 1)}>
                +1
            </button>

            <button onClick={() => setMarks(Math.max(0, marks - 1))}>
                -1
            </button>

        </div>
    );
}

function App() {

    return (
        <div className="container">

            <h1>Student Attendance System</h1>

            <StudentCard
                name="Rahul"
                rollNo="101"
                course="BCA"
            />

            <StudentCard
                name="Priya"
                rollNo="102"
                course="BBA"
            />

            <StudentCard
                name="Aman"
                rollNo="103"
                course="BCA"
            />

        </div>
    );
}

export default App;
