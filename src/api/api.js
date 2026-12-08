import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Turns an Axios error into a sentence we can show to the user
export function readError(error) {
  if (error.response) {
    return error.response.status + ": " + error.response.data;
  }
  return "Cannot reach the server. Is Spring Boot running?";
}

export default api;
