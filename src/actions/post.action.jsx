import axiosApi from "../axiosApi";
export const create = async (data) => {
  const response = await axiosApi.post("/save", data);
  return response;
};

export const update = async (data, id) => {
  const response = await axiosApi.put(`/prospect/${id}`, data);
  return response;
};

export const remove = async (id) => {
  const response = await axiosApi.delete(`/prospect/${id}`);
  return response;
};

export const fetchAll = async (searchParams) => {
  const response = await axiosApi.get(
    `/prospect-list?${searchParams ? searchParams : ""}`
  );
  return response;
};
