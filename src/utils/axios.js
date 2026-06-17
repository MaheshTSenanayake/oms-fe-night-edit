import axios from "axios";

import { BASE_URL } from "../http-common";

const axiosInstance = axios.create({ baseURL: BASE_URL });

const getToken = () => {
  return sessionStorage.getItem("accessToken");
};

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers["x-access-token"] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (res) => {
    return res;
  },
  (error) => {
    return Promise.reject(
      (error.response && error.response.data) || "Something went wrong"
    );
  }
);

export default axiosInstance;

export const endpoints = {
  auth: {
    user_auth: "/auth/signin",
    change_user_info: "/auth/changeuserinfo",
    change_password: "/auth/changepassword",
  },
  user: {
    all_ovens: "/oven/getovens",
    add_Oven: "/oven/addoven",
    update_temperature: "/oven/updatetemperature",
    all_sensors: "/sensor/getsensors",
    add_sensor: "/sensor/addsensor",
    all_process: "/process/getprocesses",
    add_process: "/process/addprocess",
    end_process: "/process/endprocess",
    next_step: "/process/nextstep",
    edit_sensor: "/sensor/editsensor",
    stop_current_step: "/process/stopcurrentstep",
    start_next_step: "/process/startnextstep",
    delete_step: "/sensor/removestep",
    delete_sensor: "/sensor/deletesensor",
  },
};
