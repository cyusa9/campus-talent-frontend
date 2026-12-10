import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError } from "../api/api";
import {
  createRecruiter,
  deleteRecruiter,
  getAllRecruiters,
  updateRecruiter,
} from "../services/recruiterService";

const emptyForm = {
  firstName: "",
  lastName: "",
  company: "",
};

export default function RecruiterPage() {
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadRecruiters() {
    setLoading(true);
    try {
      const response = await getAllRecruiters();
      setRecruiters(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecruiters();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      let response;
      if (editingId) {
        response = await updateRecruiter(editingId, form);
      } else {
        response = await createRecruiter(form);
      }
      setMessage(response.data);
      setForm(emptyForm);
      setEditingId(null);
      await loadRecruiters();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(recruiter) {
    setEditingId(recruiter.id);
    setForm({
      firstName: recruiter.firstName,
      lastName: recruiter.lastName,
      company: recruiter.company,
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
    if (!window.confirm("Are you sure you want to delete this recruiter?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteRecruiter(id);
      setMessage(response.data);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadRecruiters();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Campus <span className="text-primary">Recruiters</span>
          </h1>
          <p className="page-desc">
            Manage recruiters, view their assigned opportunity and skills, or
            click a recruiter&apos;s first name for full details.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      <section className="panel-warm">
        <h2 className="panel-title">
          {editingId ? "Edit Recruiter" : "Add New Recruiter"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="e.g. Jean"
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
                placeholder="e.g. Habimana"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                type="text"
                name="company"
                placeholder="e.g. Kigali Tech Lab"
                value={form.company}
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

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : recruiters.length === 0 ? (
        <div className="empty-state">No recruiters found.</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Company</th>
                <th>Opportunity</th>
                <th>Skills</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recruiters.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link to={"/recruiters/" + p.id} className="table-link">
                      {p.firstName}
                    </Link>
                  </td>
                  <td>{p.lastName}</td>
                  <td>{p.company}</td>
                  <td>{p.opportunity ? p.opportunity.opportunityNumber : "-"}</td>
                  <td>
                    {p.skills && p.skills.length > 0
                      ? p.skills.map((c) => c.name).join(", ")
                      : "-"}
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-warm btn-sm"
                        onClick={() => handleEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(p.id)}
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
