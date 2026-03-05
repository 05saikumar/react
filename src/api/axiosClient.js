/* 
creating instance
introspecting token in header
*/
import axios from "axios";
const api = axios.create({
    baseURL: "http://localhost:3143"
})

/*
api.interceptors.request.use 
    - before every req use this function (config)
        - here we are setting headers in config...
 # config ex structure:
    config = {
        url: "/employees",
        method: "get",
        headers: {},
        data: {},
        params: {}
    }

 ## => with axioms interceptors we can do :
            add headers , modify URL
            attach token , log requests

*/
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})
export default api