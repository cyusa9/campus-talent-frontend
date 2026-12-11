import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import { getApplicationById } from "../services/applicationService";
import { createProjectTask } from "../services/projectTaskService";

const emptyTaskForm = {
  taskName: "",
  description: "",
  hours: "",
};

export default function ApplicationDetailPage() {
  const { id } = useParams();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyTaskForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadApplication() {
    setLoading(true);
    try {
      const response = await getApplicationById(id);
      setApplication(response.data);
    } catch (err) {
      setApplication(null);
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setMessage("");
    setError("");
    loadApplication();
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      taskName: form.taskName,
      description: form.description,
      hours: Number(form.hours),
    };

    try {
      const response = await createProjectTask(id, payload);
      setMessage(response.data);
      setForm(emptyTaskForm);
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <Link to="/applications" className="back-link">
        &larr; Back to applications
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">
            Application <span className="text-primary">Details</span>
          </h1>
          <p className="page-desc">
            Review application information and assign project tasks once the
            student is hired.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : !application ? null : (
        <div>
          <section className="panel-warm">
            <h2 className="panel-title">Application Summary</h2>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Application Date</span>
                <span className="detail-value">
                  {application.applicationDate}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Student</span>
                <span className="detail-value">
                  {application.student
                    ? `${application.student.firstName} ${application.student.lastName} (${application.student.regNumber})`
                    : "-"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Recruiter</span>
                <span className="detail-value">
                  {application.recruiter
                    ? `${application.recruiter.firstName} ${application.recruiter.lastName} (${application.recruiter.company})`
                    : "-"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className={"status-badge status-" + application.status}>
                  {application.status}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Cover Note</span>
                <span className="detail-value">{application.coverNote}</span>
              </div>
            </div>

            {application.student && (
              <div className="form-actions">
                <Link
                  to={
                    "/students/" +
                    application.student.regNumber +
                    "/project-tasks"
                  }
                  className="btn btn-dark"
                >
                  See all the project tasks of this student &#8599;
                </Link>
              </div>
            )}
          </section>

          <section className="panel-warm">
            <h2 className="panel-title">Assign Project Task</h2>
            {application.status === "HIRED" ? (
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="taskName">Task Name</label>
                    <input
                      id="taskName"
                      type="text"
                      name="taskName"
                      placeholder="e.g. Build login page"
                      value={form.taskName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <input
                      id="description"
                      type="text"
                      name="description"
                      placeholder="e.g. React form with validation"
                      value={form.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="hours">Hours</label>
                    <input
                      id="hours"
                      type="number"
                      name="hours"
                      min="1"
                      placeholder="e.g. 8"
                      value={form.hours}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    Save Project Task
                  </button>
                </div>
              </form>
            ) : (
              <p className="page-desc">
                <strong>Project tasks are only for HIRED applications</strong>
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
