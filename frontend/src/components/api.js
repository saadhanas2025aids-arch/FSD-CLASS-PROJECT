
import axios from "axios"

const API = axios.create({
    baseURL: import.meta.env.DEV
        ? "http://localhost:5001"
        : "https://fsd-class-project-4do3.vercel.app"
})

API.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token");

    config.headers.Authorization = `Bearer ${token}`;

    return config;
})

export default API;
