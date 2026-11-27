import axios from "axios";

const base_url = import.meta.env.VITE_BASE_API;
// console.log(base_url);

const axiosinstance = axios.create({
  baseURL: base_url,
  headers: {
    "Content-Type": "application/json",
  },
});
// request interceptor
axiosinstance.interceptors.request.use(
  function (config) {
    console.log("request", config);
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

// response interceptor
axiosinstance.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    const ogreq = error.config;
    if (error.response.status === 401 && !ogreq.retry) {
      ogreq.retry = true;
      const refreshToken = localStorage.getItem("refreshToken");
      try {
        const response = await axiosinstance.post("token/refresh/", {
          refresh: refreshToken,
        });
        localStorage.setItem("accessToken", response.data.access);
        ogreq.headers["Authorization"] = `Bearer ${response.data.access}`;
        console.log("response", response.data);
        return axiosinstance(ogreq);
      } catch (error) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";
        console.error("response error", error);
      }
    }
    return Promise.reject(error);
  },
);
export default axiosinstance;
