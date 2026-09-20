import axios from "axios";


//Create an axios instance
const api = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`,
    withCredentials: true // if you want to send cookies with requests, set this to true
})

export default api;