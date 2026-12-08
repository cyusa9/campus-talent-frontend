import api from "../api/api";

export const createProjectTask = (applicationId, data) =>
  api.post("/project-tasks/save", data, { params: { applicationId } });
export const getProjectTasksByStudent = (regNumber) =>
  api.get(`/project-tasks/student/${regNumber}`);
export const deleteProjectTask = (id) => api.delete(`/project-tasks/delete/${id}`);
