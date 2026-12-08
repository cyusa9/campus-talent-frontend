import api from "../api/api";

export const getAllOpportunities = () => api.get("/opportunities/all");
export const getFreeOpportunities = () => api.get("/opportunities/free");
export const createOpportunity = (data) => api.post("/opportunities/save", data);
export const updateOpportunity = (id, data) => api.put(`/opportunities/update/${id}`, data);
export const deleteOpportunity = (id) => api.delete(`/opportunities/delete/${id}`);
