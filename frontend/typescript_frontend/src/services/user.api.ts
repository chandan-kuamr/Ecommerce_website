import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9353/api"
});


export const signupUser = (data: any) => {
  return API.post("/users/signup", data);
};

export const loginUser = (data: any) => {
  return API.post("/users/", data);
};

