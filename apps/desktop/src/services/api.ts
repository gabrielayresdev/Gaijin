import axios, { AxiosError } from "axios";
import type { InternalAxiosRequestConfig } from "axios";

export const URL = "http://localhost:8000/";

const api = axios.create({
  baseURL: URL,
  // timeout: 10000,
  // timeoutErrorMessage: 'Tempo limite de requisição foi excedido.',
});

export default api;
