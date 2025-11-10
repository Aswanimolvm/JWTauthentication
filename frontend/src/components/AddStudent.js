import React, { useState } from "react";
import axios from "axios";

function AddStudent({ onAdd }) {
  const [form, setForm] = useState({ name: "", age: "", grade: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const token = localStorage.getItem("access");
    const headers = { Authorization: `Bearer ${token}` };

    axios
      .post("http://127.0.0.1:8000/api/students/", form, { headers })
      .then((res) => {
        onAdd(res.data);
        setForm({ name: "", age: "", grade: "" });
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <input name="grade" placeholder="Grade" value={form.grade} onChange={handleChange} />
      <button onClick={handleSubmit}>Add Student</button>
    </div>
  );
}

export default AddStudent;
