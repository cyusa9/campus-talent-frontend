import { useEffect, useState } from "react";
import { readError } from "../api/api";
import {
  createOpportunity,
  deleteOpportunity,
  getAllOpportunities,
  getFreeOpportunities,
  updateOpportunity,
} from "../services/opportunityService";

const emptyForm = {
  opportunityNumber: "",
  title: "",
};

export default function OpportunityPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("all");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadOpportunities(mode = view) {
    setLoading(true);
    try {
      const response =
        mode === "free"
          ? await getFreeOpportunities()
          : await getAllOpportunities();
      setOpportunities(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOpportunities("all");
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleShowAll() {
    setView("all");
    setError("");
    await loadOpportunities("all");
  }

  async function handleShowFree() {
    setView("free");
    setError("");
    await loadOpportunities("free");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      opportunityNumber: Number(form.opportunityNumber),
      title: form.title,
    };

    try {
      let response;
      if (editingId) {
        response = await updateOpportunity(editingId, payload);
      } else {
        response = await createOpportunity(payload);
      }
      setMessage(response.data);
      setForm(emptyForm);
      setEditingId(null);
      await loadOpportunities(view);
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(opportunity) {
    setEditingId(opportunity.id);
    setForm({
      opportunityNumber: String(opportunity.opportunityNumber),
      title: opportunity.title,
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
    if (!window.confirm("Are you sure you want to delete this opportunity?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteOpportunity(id);
      setMessage(response.data);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadOpportunities(view);
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Posted <span className="text-primary">Opportunities</span>
          </h1>
          <p className="page-desc">
            Manage campus opportunities and filter the ones not yet assigned to
            a recruiter.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      <section className="panel-warm">
        <h2 className="panel-title">
          {editingId ? "Edit Opportunity" : "Add New Opportunity"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="opportunityNumber">Opportunity Number</label>
              <input
                id="opportunityNumber"
                type="number"
                name="opportunityNumber"
                placeholder="e.g. 1005"
                value={form.opportunityNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="e.g. Campus Mobile App"
                value={form.title}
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

      <div className="toolbar">
        <div className="toolbar-group">
          <button
            type="button"
            className={view === "all" ? "btn btn-dark" : "btn btn-warm"}
            onClick={handleShowAll}
          >
            All opportunities
          </button>
          <button
            type="button"
            className={view === "free" ? "btn btn-dark" : "btn btn-warm"}
            onClick={handleShowFree}
          >
            Free opportunities
          </button>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : opportunities.length === 0 ? (
        <div className="empty-state">No opportunities found.</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Opportunity Number</th>
                <th>Title</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map((opportunity) => (
                <tr key={opportunity.id}>
                  <td>{opportunity.opportunityNumber}</td>
                  <td>{opportunity.title}</td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-warm btn-sm"
                        onClick={() => handleEdit(opportunity)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(opportunity.id)}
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
