import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import {
  addSkillToRecruiter,
  changeRecruiterOpportunity,
  getRecruiterById,
} from "../services/recruiterService";
import { getStudentsOfRecruiter } from "../services/studentService";
import { getAllSkills } from "../services/skillService";
import { getFreeOpportunities } from "../services/opportunityService";

export default function RecruiterDetailPage() {
  const { id } = useParams();

  const [recruiter, setRecruiter] = useState(null);
  const [students, setStudents] = useState([]);
  const [skills, setSkills] = useState([]);
  const [freeOpportunities, setFreeOpportunities] = useState([]);
  const [chosenSkillId, setChosenSkillId] = useState("");
  const [chosenOpportunityNumber, setChosenOpportunityNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadRecruiterData() {
    setLoading(true);
    try {
      const recruiterResponse = await getRecruiterById(id);
      setRecruiter(recruiterResponse.data);

      const [studentsResponse, skillsResponse, freeOppResponse] =
        await Promise.all([
          getStudentsOfRecruiter(id),
          getAllSkills(),
          getFreeOpportunities(),
        ]);

      setStudents(studentsResponse.data);
      setSkills(skillsResponse.data);
      setFreeOpportunities(freeOppResponse.data);
    } catch (err) {
      setRecruiter(null);
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setMessage("");
    setError("");
    loadRecruiterData();
  }, [id]);

  async function handleAddSkill(e) {
    e.preventDefault();
    if (!chosenSkillId) return;
    setMessage("");
    setError("");
    try {
      const response = await addSkillToRecruiter(id, chosenSkillId);
      setMessage(response.data);
      setChosenSkillId("");
      await loadRecruiterData();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleChangeOpportunity(e) {
    e.preventDefault();
    if (!chosenOpportunityNumber) return;
    setMessage("");
    setError("");
    try {
      const response = await changeRecruiterOpportunity(
        id,
        Number(chosenOpportunityNumber)
      );
      setMessage(response.data);
      setChosenOpportunityNumber("");
      await loadRecruiterData();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div>
      <Link to="/recruiters" className="back-link">
        &larr; Back to recruiters
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">
            Recruiter <span className="text-primary">Details</span>
          </h1>
          <p className="page-desc">
            Inspect recruiter profile, assign skills, change opportunity, and
            view matching students.
          </p>
        </div>
      </div>

      {message && <div className="msg-success">{message}</div>}
      {error && <div className="msg-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : !recruiter ? null : (
        <div>
          <section className="panel-warm">
            <h2 className="panel-title">
              {recruiter.firstName} {recruiter.lastName}
            </h2>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">First Name</span>
                <span className="detail-value">{recruiter.firstName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Last Name</span>
                <span className="detail-value">{recruiter.lastName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Company</span>
                <span className="detail-value">{recruiter.company}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Opportunity</span>
                <span className="detail-value">
                  {recruiter.opportunity
                    ? `${recruiter.opportunity.opportunityNumber} - ${recruiter.opportunity.title}`
                    : "-"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Skills</span>
                <span className="detail-value">
                  {recruiter.skills && recruiter.skills.length > 0
                    ? recruiter.skills.map((s) => s.name).join(", ")
                    : "-"}
                </span>
              </div>
            </div>
          </section>

          <section className="panel-warm">
            <h2 className="panel-title">Manage Skills &amp; Opportunity</h2>
            <div className="form-grid">
              <form onSubmit={handleAddSkill}>
                <div className="form-group">
                  <label htmlFor="skillSelect">Give a Skill</label>
                  <select
                    id="skillSelect"
                    value={chosenSkillId}
                    onChange={(e) => setChosenSkillId(e.target.value)}
                    required
                  >
                    <option value="">-- Select a skill --</option>
                    {skills.map((skill) => (
                      <option key={skill.id} value={skill.id}>
                        {skill.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    Add skill
                  </button>
                </div>
              </form>

              <form onSubmit={handleChangeOpportunity}>
                <div className="form-group">
                  <label htmlFor="opportunitySelect">
                    Assign Free Opportunity
                  </label>
                  <select
                    id="opportunitySelect"
                    value={chosenOpportunityNumber}
                    onChange={(e) => setChosenOpportunityNumber(e.target.value)}
                    required
                  >
                    <option value="">-- Select a free opportunity --</option>
                    {freeOpportunities.map((opp) => (
                      <option key={opp.id} value={opp.opportunityNumber}>
                        {opp.opportunityNumber} - {opp.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-dark">
                    Change opportunity
                  </button>
                </div>
              </form>
            </div>
          </section>

          <section>
            <h2 className="panel-title">Students of this recruiter</h2>
            {students.length === 0 ? (
              <div className="empty-state">
                No students found for this recruiter.
              </div>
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
