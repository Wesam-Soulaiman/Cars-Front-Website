import axios from "axios";

const baseURL = "http://89.116.23.191:8000/api";

const client = axios.create({ baseURL, timeout: 7000 });

export const request = async (options) => {
  return client(options);
};
