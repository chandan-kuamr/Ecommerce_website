import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9353/api"
});

export const getUsers = () => API.get("/admin/users");

export const deleteUser = (id: string) =>
  API.delete(`/admin/users/${id}`);




// export const updateUserRole = (id: string, role: string) =>
//   API.put(`/admin/users/${id}`, { role });
