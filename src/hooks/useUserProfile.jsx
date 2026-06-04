import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { mapUser } from "./mappers";

const API = axios.create({
  baseURL: "https://api.github.com",
});

const fetchUser = async (username) => {
  try {
    const res = await API.get(`/users/${username}`);
    return mapUser(res.data);
  } catch (error) {
    const status = error?.response?.status;
    const headers = error?.response?.headers || {};
    const remaining = headers["x-ratelimit-remaining"];
    const reset = headers["x-ratelimit-reset"];


    throw error;
  }
};

export const useUserProfile = (username) => {
  console.log("PROFILE")
  return useQuery({
    queryKey: ["user", username],
    queryFn: () => fetchUser(username),
    enabled: !!username,
    staleTime: 1000 * 60 * 5,
  });
};