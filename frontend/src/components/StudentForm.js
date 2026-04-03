import React, { useState } from 'react';
import axios from 'axios';

function StudentForm({ onStudentAdded }) {
  const [student, setStudent] = useState({ name: '', email: '', age: '' });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/students', student);
      setStudent({ name: '', email: '', age: '' });
      onStudentAdded(); // Refresh list
    } catch (err) {
      console.error('Failed to add student', err);
    }
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={student.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={student.age}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;