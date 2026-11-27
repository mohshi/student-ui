import { useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

// 1. Define the Student model
interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
}

function App() {
  // 2. Store student records
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "React",
    },
     {
      id: 1,
      name: "John",
      email: "John@gmail.com",
      course: "React",
    },
    {
      id: 2,
      name: "Priya Patil",
      email: "priya@gmail.com",
      course: "TypeScript",
    },
  ]);

  // 3. Store form values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  // Track which student is being edited
  const [editId, setEditId] = useState<number | null>(null);

  // 4. CREATE and UPDATE
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !course.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (editId !== null) {
      // UPDATE existing student
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editId
            ? {
                ...student,
                name: name.trim(),
                email: email.trim(),
                course: course.trim(),
              }
            : student
        )
      );

      setEditId(null);
    } else {
      // CREATE new student
      const newStudent: Student = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        course: course.trim(),
      };

      setStudents((previous) => [...previous, newStudent]);
    }

    clearForm();
  };

  // 5. Load student details into the form
  const handleEdit = (student: Student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
  };

  // 6. DELETE student
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );

    if (editId === id) {
      clearForm();
    }
  };

  // 7. Reset the form
  const clearForm = () => {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
  };

  // 8. Render the UI
  return (
    <main className="container">
      <h1>Student Management</h1>
      <p className="subtitle">
        {/* React + TypeScript CRUD Application */}
      </p>

      <section className="form-card">
        <h2>{editId !== null ? "Edit Student" : "Add Student"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="course">Course</label>
            <input
              id="course"
              type="text"
              placeholder="Enter course name"
              value={course}
              onChange={(event) => setCourse(event.target.value)}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editId !== null ? "Update Student" : "Add Student"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="btn-secondary"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="list-card">
        <h2>Student List ({students.length})</h2>

        {students.length === 0 ? (
          <p>No students found. Add your first student.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn-edit"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="btn-delete"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
