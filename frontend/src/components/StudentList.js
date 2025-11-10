import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";
import { useNavigate } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("access");
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/students/", { headers })
      .then((res) => setStudents(res.data))
      .catch(() => {
        alert("Please login again!");
        navigate("/");
      });
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/api/students/${id}/`, { headers })
      .then(() => setStudents(students.filter((s) => s.id !== id)));
  };

  const handleUpdate = (student) => {
    const newGrade = prompt("Enter new grade:", student.grade);
    if (newGrade) {
      axios
        .put(
          `http://127.0.0.1:8000/api/students/${student.id}/`,
          { ...student, grade: newGrade },
          { headers }
        )
        .then((res) =>
          setStudents(
            students.map((s) => (s.id === student.id ? res.data : s))
          )
        );
    }
  };

  const handleAdd = (newStudent) => setStudents([...students, newStudent]);
  const handleLogout = () => {
    localStorage.removeItem("access");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🎓 Student Dashboard</h2>
      <button onClick={handleLogout}>🚪 Logout</button>
      <AddStudent onAdd={handleAdd} />
      <table border="1" align="center" cellPadding="8">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Age</th><th>Grade</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.grade}</td>
              <td>
                <button onClick={() => handleUpdate(s)}>✏️</button>
                <button onClick={() => handleDelete(s.id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
