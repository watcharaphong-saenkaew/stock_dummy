import axios from "axios";

const http = axios.create({
    baseURL: process.env.NEXT_PUBLIC_URL,
    timeout: 300000,
})

http.interceptors.response.use(
    (res) => res,
    (err) => {
        console.error("API Error:", err);
        throw err;
    }
)

export default http;