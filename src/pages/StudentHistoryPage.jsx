import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import {
  deleteProjectTask,
  getProjectTasksByStudent,
} from "../services/projectTaskService";

export default function StudentHistoryPage() {
  const { regNumber } = useParams();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    try {
      const response = await getProjectTasksByStudent(regNumber);
      setTasks(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setMessage("");
    setError("");
    loadTasks();
  }, [regNumber]);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this project task?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteProjectTask(id);
      setMessage(response.data);
      await loadTasks();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <Link to="/students" className="back-link">
        &larr; Back to students
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">
            Project Task <span className="text-primary">History</span>
          </h1>
          <p className="page-desc">
            Assigned project tasks for student registration number{" "}
            <strong>{regNumber}</strong>.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">No project task yet</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Assigned Date</th>
                <th>Task Name</th>
                <th>Description</th>
                <th>Hours</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.assignedDate}</td>
                  <td>{task.taskName}</td>
                  <td>{task.description}</td>
                  <td>{task.hours}</td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(task.id)}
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
