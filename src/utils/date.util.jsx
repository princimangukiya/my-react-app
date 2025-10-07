import dayjs from "dayjs";

export const formatDate = (date) => {
  return dayjs(date).format("ddd, DD MMM YYYY [at] h.mm A");
};
