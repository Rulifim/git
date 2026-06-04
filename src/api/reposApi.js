import axios from "axios";

const API = axios.create({
  baseURL: "https://api.github.com",
});

export const searchRepos = async ({ query, page = 1, perPage = 10, signal }) => {
  if (!query) return { items: [], total_count: 0 };

  const res = await API.get("/search/repositories", {
    params: {
      q: query,
      per_page: perPage,
      page,
    },
    signal,
  });

  return res.data;
};

export const fetchRepo = async (owner, repo) => {
  const res = await API.get(`/repos/${owner}/${repo}`);
  return res.data;
};

export const fetchContributors = async (owner, repo) => {
  const res = await API.get(`/repos/${owner}/${repo}/contributors`);
  return res.data;
};
