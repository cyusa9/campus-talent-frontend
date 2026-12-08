import api from "../api/api";

export const getAllApplications = () => api.get("/applications/all");
export const getApplicationById = (id) => api.get(`/applications/${id}`);
export const getApplicationsByStatus = (status) =>
  api.get("/applications/by-status", { params: { status } });
export const getApplicationsBetween = (start, end) =>
  api.get("/applications/between", { params: { start, end } });
export const getApplicationStatsByStatus = () =>
  api.get("/applications/stats/by-status");
export const createApplication = (data) => api.post("/applications/save", data);
export const updateApplicationStatus = (id, status) =>
  api.patch(`/applications/${id}/status`, null, { params: { status } });
export const deleteApplication = (id) => api.delete(`/applications/delete/${id}`);
