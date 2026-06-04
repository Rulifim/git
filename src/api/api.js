import axios from "axios";

const API = axios.create({
  baseURL: "https://api.github.com",
});

export const searchUsers = async (query, page = 1, signal) => {
  if (!query) return { items: [], total_count: 0 };

  const res = await API.get("/search/users", {
    params: {
      q: query,
      page,
      per_page: 20, 
    },
    signal,
  });

  return res.data; 
};