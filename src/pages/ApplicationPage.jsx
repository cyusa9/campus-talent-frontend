import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { readError } from "../api/api";
import {
  deleteApplication,
  getAllApplications,
  getApplicationsBetween,
  getApplicationsByStatus,
  updateApplicationStatus,
} from "../services/applicationService";

export default function ApplicationPage() {
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  const [status, setStatus] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [dateFilterActive, setDateFilterActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(location.state?.message || "");
  const [error, setError] = useState("");

  async function loadApplications(selectedStatus = status) {
    setLoading(true);
    try {
      const response =
        selectedStatus === "All"
          ? await getAllApplications()
          : await getApplicationsByStatus(selectedStatus);
      setApplications(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  async function loadApplicationsBetween(start, end) {
    setLoading(true);
    try {
      const response = await getApplicationsBetween(start, end);
      setApplications(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!dateFilterActive) {
      loadApplications(status);
    }
  }, [status, dateFilterActive]);

  async function handleDateFilter(e) {
    e.preventDefault();
    if (!fromDate || !toDate) return;
    setMessage("");
    setError("");
    setDateFilterActive(true);
    await loadApplicationsBetween(fromDate, toDate);
  }

  function handleClearDates() {
    setFromDate("");
    setToDate("");
    setError("");
    setDateFilterActive(false);
  }

  async function reloadCurrentView() {
    if (dateFilterActive && fromDate && toDate) {
      await loadApplicationsBetween(fromDate, toDate);
    } else {
      await loadApplications(status);
    }
  }

  async function handleStatusChange(id, newStatus) {
    setMessage("");
    setError("");
    try {
      const response = await updateApplicationStatus(id, newStatus);
      setMessage(response.data);
      await reloadCurrentView();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteApplication(id);
      setMessage(response.data);
      await reloadCurrentView();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Student <span className="text-primary">Applications</span>
          </h1>
          <p className="page-desc">
            Filter applications by status or date period, progress candidates
            from SUBMITTED to HIRED, or click a date to open application
            details.
          </p>
        </div>

        <Link to="/applications/new" className="btn btn-primary">
          + New application
        </Link>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      <div className="toolbar">
        <div className="toolbar-group">
          <label htmlFor="statusFilter">
            <strong>Status:</strong>
          </label>
          <select
            id="statusFilter"
            value={status}
            onChange={(e) => {
              setError("");
              setDateFilterActive(false);
              setStatus(e.target.value);
            }}
          >
            <option value="All">All</option>
            <option value="SUBMITTED">SUBMITTED</option>
            <option value="SHORTLISTED">SHORTLISTED</option>
            <option value="HIRED">HIRED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>

        <form className="toolbar-group" onSubmit={handleDateFilter}>
          <label htmlFor="fromDate">
            <strong>From</strong>
          </label>
          <input
            id="fromDate"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            required
          />

          <label htmlFor="toDate">
            <strong>To</strong>
          </label>
          <input
            id="toDate"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-dark">
            Show
          </button>

          {dateFilterActive && (
            <button
              type="button"
              className="btn btn-warm"
              onClick={handleClearDates}
            >
              Clear dates
            </button>
          )}
        </form>
      </div>

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : applications.length === 0 ? (
        <div className="empty-state">No applications found.</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Application Date</th>
                <th>Student</th>
                <th>Recruiter</th>
                <th>Cover Note</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((e) => (
                <tr key={e.id}>
                  <td>
                    <Link to={"/applications/" + e.id} className="table-link">
                      {e.applicationDate}
                    </Link>
                  </td>
                  <td>
                    {e.student
                      ? `${e.student.firstName} ${e.student.lastName}`
                      : "-"}
                  </td>
                  <td>
                    {e.recruiter
                      ? `${e.recruiter.firstName} ${e.recruiter.lastName}`
                      : "-"}
                  </td>
                  <td>{e.coverNote}</td>
                  <td>
                    <span className={"status-badge status-" + e.status}>
                      {e.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      {e.status === "SUBMITTED" && (
                        <>
                          <button
                            type="button"
                            className="btn btn-dark btn-sm"
                            onClick={() =>
                              handleStatusChange(e.id, "SHORTLISTED")
                            }
                          >
                            SHORTLISTED
                          </button>
                          <button
                            type="button"
                            className="btn btn-warm btn-sm"
                            onClick={() => handleStatusChange(e.id, "REJECTED")}
                          >
                            REJECTED
                          </button>
                        </>
                      )}

                      {e.status === "SHORTLISTED" && (
                        <>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => handleStatusChange(e.id, "HIRED")}
                          >
                            HIRED
                          </button>
                          <button
                            type="button"
                            className="btn btn-warm btn-sm"
                            onClick={() => handleStatusChange(e.id, "REJECTED")}
                          >
                            REJECTED
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(e.id)}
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
