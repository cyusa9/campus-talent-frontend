import { useEffect, useState } from "react";
import { readError } from "../api/api";
import {
  createSkill,
  deleteSkill,
  getAllSkills,
  updateSkill,
} from "../services/skillService";

export default function SkillPage() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadSkills() {
    setLoading(true);
    try {
      const response = await getAllSkills();
      setSkills(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSkills();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      let response;
      if (editingId) {
        response = await updateSkill(editingId, { name });
      } else {
        response = await createSkill({ name });
      }
      setMessage(response.data);
      setName("");
      setEditingId(null);
      await loadSkills();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(skill) {
    setEditingId(skill.id);
    setName(skill.name);
    setMessage("");
    setError("");
  }

  function handleCancel() {
    setEditingId(null);
    setName("");
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteSkill(id);
      setMessage(response.data);
      if (editingId === id) {
        setEditingId(null);
        setName("");
      }
      await loadSkills();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Campus <span className="text-primary">Skills</span>
          </h1>
          <p className="page-desc">
            View, add, rename, and remove skills that recruiters look for.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      <section className="panel-warm">
        <h2 className="panel-title">
          {editingId ? "Edit Skill" : "Add New Skill"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="skill-name">Skill Name</label>
              <input
                id="skill-name"
                type="text"
                name="name"
                placeholder="e.g. Java, Graphic Design"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
      ) : skills.length === 0 ? (
        <div className="empty-state">No skills found.</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id}>
                  <td>{skill.name}</td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-warm btn-sm"
                        onClick={() => handleEdit(skill)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(skill.id)}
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
