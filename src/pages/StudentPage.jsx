import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError } from "../api/api";
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  searchStudentsByLastName,
  updateStudent,
} from "../services/studentService";

const emptyForm = {
  firstName: "",
  lastName: "",
  regNumber: "",
  email: "",
  faculty: "",
};

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    setLoading(true);
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSearch(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const response = await searchStudentsByLastName(searchText.trim());
      setStudents(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleShowAll() {
    setSearchText("");
    setError("");
    await loadStudents();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      let response;
      if (editingId) {
        response = await updateStudent(editingId, form);
      } else {
        response = await createStudent(form);
      }
      setMessage(response.data);
      setForm(emptyForm);
      setEditingId(null);
      setSearchText("");
      await loadStudents();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(student) {
    setEditingId(student.id);
    setForm({
      firstName: student.firstName,
      lastName: student.lastName,
      regNumber: student.regNumber,
      email: student.email,
      faculty: student.faculty,
    });
    setMessage("");
    setError("");
  }

  function handleCancel() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteStudent(id);
      setMessage(response.data);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadStudents();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Registered <span className="text-primary">Students</span>
          </h1>
          <p className="page-desc">
            Add, edit, search, and manage university students on CampusTalent.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      <section className="panel-warm">
        <h2 className="panel-title">
          {editingId ? "Edit Student" : "Add New Student"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="e.g. Grace"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                placeholder="e.g. Mutesi"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="regNumber">Reg Number</label>
              <input
                id="regNumber"
                type="text"
                name="regNumber"
                placeholder="e.g. 23-0995"
                value={form.regNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="e.g. grace.mutesi@auca.ac.rw"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="faculty">Faculty</label>
              <input
                id="faculty"
                type="text"
                name="faculty"
                placeholder="e.g. Information Technology"
                value={form.faculty}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? "Update" : "Save"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <form className="toolbar" onSubmit={handleSearch}>
        <div className="toolbar-group">
          <input
            type="text"
            placeholder="Search by lastName"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button type="submit" className="btn btn-dark">
            Search
          </button>
          <button
            type="button"
            className="btn btn-warm"
            onClick={handleShowAll}
          >
            Show all
          </button>
        </div>
      </form>

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : students.length === 0 ? (
        <div className="empty-state">No student found</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Reg Number</th>
                <th>Email</th>
                <th>Faculty</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td>{student.regNumber}</td>
                  <td>{student.email}</td>
                  <td>{student.faculty}</td>
                  <td>
                    <div className="actions-cell">
                      <Link
                        to={"/students/" + student.regNumber + "/project-tasks"}
                        className="btn btn-secondary btn-sm"
                      >
                        History
                      </Link>
                      <button
                        type="button"
                        className="btn btn-warm btn-sm"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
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
    </div>
  );
}
