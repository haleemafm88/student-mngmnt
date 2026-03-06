import React, { useState } from "react";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRoll, setEditRoll] = useState("");
  const [editClass, setEditClass] = useState("");

  // Add Student

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !roll || !studentClass) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some((s) => s.roll === roll);
    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name: name,
      roll: roll,
      class: studentClass
    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setStudentClass("");
  };

  // Delete Student
  const deleteStudent = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
  };

  // Start Edit
  const startEdit = (student) => {
    setEditId(student.id);
    setEditName(student.name);
    setEditRoll(student.roll);
    setEditClass(student.class);
  };

  // Save Edit
  const saveEdit = (id) => {

    if (!editName || !editRoll || !editClass) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some(
      (s) => s.roll === editRoll && s.id !== id
    );

    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const updated = students.map((student) =>
      student.id === id
        ? { ...student, name: editName, roll: editRoll, class: editClass }
        : student
    );

    setStudents(updated);
    setEditId(null);
  };

  // Search Filter
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>STUDENT LIST MANAGEMENT</h2>

      {/* Add Student Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          type="text"
          placeholder="Class"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>

      <br />

      {/* Search */}
      <input
        type="text"
        placeholder="Search student by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* Student Table */}
      <table border="3" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    student.name
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editRoll}
                      onChange={(e) => setEditRoll(e.target.value)}
                    />
                  ) : (
                    student.roll
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editClass}
                      onChange={(e) => setEditClass(e.target.value)}
                    />
                  ) : (
                    student.class
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <>
                      <button onClick={() => saveEdit(student.id)}>Save</button>
                      <button onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(student)}>Edit</button>
                      <button onClick={() => deleteStudent(student.id)}>Delete</button>
                    </>
                  )}
                </td>

              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default App;