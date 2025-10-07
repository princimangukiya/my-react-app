import axios from "axios";
import { toast } from "react-toastify";
import config from "@config";

const axiosApi = axios.create({
  baseURL: config.apiUrl,
});

axiosApi.interceptors.request.use(
  (request) => {
    // Add Authorization token if exists
    const token = localStorage.getItem("token"); // or from context/state
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }

    // Handle Content-Type based on data type
    if (request.data instanceof FormData) {
      delete request.headers["Content-Type"]; // Let Axios set it for FormData
    } else {
      request.headers["Content-Type"] = "application/json";
    }

    return request;
  },
  (error) => Promise.reject(error)
);

axiosApi.interceptors.response.use(
  (response) => response.data.data,
  (error) => {
    const message = error.response?.data?.message || "Something went wrong";
    toast.error(message);
    return Promise.reject(error);
  }
);
export default axiosApi;
