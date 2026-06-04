import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API = axios.create({
  baseURL: "https://api.github.com",
});

const fetchRepos = async (username) => {
  if (!username) return []; // страховка
  const res = await API.get(`/users/${username}/repos`);
  return res.data;
};

export const useUserRepos = (username) => {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => fetchRepos(username),
    enabled: !!username,               
    staleTime: 1000 * 60,              
    refetchOnWindowFocus: false,
    retry: (failureCount, error) => {
      const status = error?.response?.status;
      if (status === 403) return false; 
      return failureCount < 2;
    },
    retryDelay: (attempt) => attempt * 1000,
  });
};