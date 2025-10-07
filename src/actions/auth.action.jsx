import axiosApi from "../axiosApi";

export const login = async (data) => {
  const response = await axiosApi.post(`/user/login`, data);
  return response;
};

export const registration = async (data) => {
  const response = await axiosApi.post(`/user/register`, data);
  return response;
};
