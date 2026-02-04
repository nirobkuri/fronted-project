import axios from "axios";

const axio_instance = axios.create({
    baseURL : import.meta.env.VITE_APP_BASE_URL,
})

axio_instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;

})

export default axio_instance;