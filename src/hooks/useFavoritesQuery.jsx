import { useQuery } from "@tanstack/react-query";

const favouritesKey = "favourites";

const getFavorites = () => {
  const stored = localStorage.getItem(favouritesKey);
  return stored ? JSON.parse(stored) : [];
};

export const useFavoritesQuery = (sortBy = "date") => {
  return useQuery({
    queryKey: ["favorites", sortBy],
    queryFn: () => {
      const list = getFavorites();

      if (sortBy === "name") {
        return [...list].sort((a, b) =>
          a.login.localeCompare(b.login, "en", { sensitivity: "base" })
        );
      }

      return [...list].sort(
        (a, b) => new Date(b.addedAt) - new Date(a.addedAt)
      );
    },
    staleTime: Infinity,
  });
};