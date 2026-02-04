import axios from "axios";

const axio_instance = axios.create({
    baseURL : import.meta.env.VITE_APP_BASE_URL,
})