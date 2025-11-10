import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";   // ✅ Add this line
import StudentList from "./components/StudentList";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />   {/* ✅ Register route */}
        <Route path="/students" element={<StudentList />} />
      </Routes>
    </Router>
  );
}

export default App;
