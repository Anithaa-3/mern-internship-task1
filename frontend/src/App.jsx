
import { useEffect, useState } from "react";
import "./App.css";

function App() {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // Fetch student details
    const fetchStudents = () => {
        setLoading(true);
        setError("");

        fetch("http://localhost:5000/api/students")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to fetch students");
                }
                return response.json();
            })
            .then(data => {
                setStudents(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Search students
    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">

            <header>
                <h1>Student Management System</h1>
                <p>Manage and view student records</p>
            </header>

            <div className="dashboard">

                <div className="summary-card">
                    <h3>Total Students</h3>
                    <h1>{students.length}</h1>
                </div>

            </div>

            <div className="section-header">
                <h2>Student Directory</h2>

                <button onClick={fetchStudents}>
                    Refresh
                </button>
            </div>

            <input
                type="text"
                placeholder="Search student by name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            {loading && <p>Loading students...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && filteredStudents.length === 0 && (
                <p>No students found.</p>
            )}

            <div className="student-list">

                {filteredStudents.map(student => (

                    <div className="student-card" key={student._id}>

                        <h3>{student.name}</h3>

                        <p>Department: {student.department}</p>

                        <p>Year: {student.year}</p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;
