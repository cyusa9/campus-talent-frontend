import api from "../api/api";

export const getAllRecruiters = () => api.get("/recruiters/all");
export const getRecruiterById = (id) => api.get(`/recruiters/${id}`);
export const createRecruiter = (data) => api.post("/recruiters/save", data);
export const updateRecruiter = (id, data) => api.put(`/recruiters/update/${id}`, data);
export const deleteRecruiter = (id) => api.delete(`/recruiters/delete/${id}`);
export const addSkillToRecruiter = (recruiterId, skillId) =>
  api.put(`/recruiters/${recruiterId}/skills/${skillId}`);
export const changeRecruiterOpportunity = (recruiterId, opportunityNumber) =>
  api.patch(`/recruiters/${recruiterId}/opportunity`, null, {
    params: { opportunityNumber },
  });
