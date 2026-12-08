import api from "../api/api";

export const getAllSkills = () => api.get("/skills/all");
export const createSkill = (data) => api.post("/skills/save", data);
export const updateSkill = (id, data) => api.put(`/skills/update/${id}`, data);
export const deleteSkill = (id) => api.delete(`/skills/delete/${id}`);
