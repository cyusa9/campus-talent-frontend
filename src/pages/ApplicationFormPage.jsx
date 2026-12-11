import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { readError } from "../api/api";
import { createApplication } from "../services/applicationService";
import { getAllStudents } from "../services/studentService";
import { getAllRecruiters } from "../services/recruiterService";

export default function ApplicationFormPage() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    studentId: "",
    recruiterId: "",
    applicationDate: "",
    coverNote: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOptions() {
      setLoading(true);
      try {
        const [studentsRes, recruitersRes] = await Promise.all([
          getAllStudents(),
          getAllRecruiters(),
        ]);
        setStudents(studentsRes.data);
        setRecruiters(recruitersRes.data);
      } catch (err) {
        setError(readError(err));
      } finally {
        setLoading(false);
      }
    }
    loadOptions();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const payload = {
      applicationDate: form.applicationDate,
      coverNote: form.coverNote,
      student: { id: form.studentId },
      recruiter: { id: form.recruiterId },
    };

    try {
      const response = await createApplication(payload);
      navigate("/applications", { state: { message: response.data } });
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
            New <span className="text-primary">Application</span>
          </h1>
          <p className="page-desc">
            Submit a student application to a recruiter. Status is automatically
            set to SUBMITTED by the server.
          </p>
        </div>
      </div>

      {error && <div className="msg-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : (
        <section className="panel-warm">
          <h2 className="panel-title">Application Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="studentId">Student</label>
                <select
                  id="studentId"
                  name="studentId"
                  value={form.studentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select a student --</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.firstName} {student.lastName} ({student.regNumber}
                      )
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="recruiterId">Recruiter</label>
                <select
                  id="recruiterId"
                  name="recruiterId"
                  value={form.recruiterId}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select a recruiter --</option>
                  {recruiters.map((recruiter) => (
                    <option key={recruiter.id} value={recruiter.id}>
                      {recruiter.firstName} {recruiter.lastName} (
                      {recruiter.company})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="applicationDate">Application Date</label>
                <input
                  id="applicationDate"
                  type="date"
                  name="applicationDate"
                  value={form.applicationDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="coverNote">Cover Note</label>
                <input
                  id="coverNote"
                  type="text"
                  name="coverNote"
                  placeholder="Short note about matching skills"
                  value={form.coverNote}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save Application
              </button>
              <Link to="/applications" className="btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
