import axios from "axios";

export const climaFetch = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});

export const postsFetch = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});