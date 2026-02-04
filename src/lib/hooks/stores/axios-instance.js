import axios from "axios";

const axio_instance = axios.create({
    baseURL : "http://localhost:5000/api/v1",
})