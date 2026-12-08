import api from "../api/api";

export const getAllStudents = () => api.get("/students/all");
export const createStudent = (data) => api.post("/students/save", data);
export const updateStudent = (id, data) => api.put(`/students/update/${id}`, data);
export const deleteStudent = (id) => api.delete(`/students/delete/${id}`);
export const searchStudentsByLastName = (lastName) =>
  api.get("/students/by-last-name", { params: { lastName } });
export const getStudentsOfRecruiter = (recruiterId) =>
  api.get(`/students/of-recruiter/${recruiterId}`);
