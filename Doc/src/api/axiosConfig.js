

import axios from "axios";

const API = axios.create({
  // baseURL: "https://appointmentbackend-4wer.onrender.com",
  //  baseURL:"http://localhost:5000",
  baseURL: import.meta.env.VITE_API_URL,
});

export default API;