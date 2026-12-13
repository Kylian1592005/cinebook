import axios from "axios";

const api = import.meta.env.VITE_API_URL;

const instance = axios.create({
  baseURL: api || "http://localhost:5000",
});

export default instance;