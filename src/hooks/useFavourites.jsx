import { useMutation, useQueryClient } from "@tanstack/react-query";

const favouritesKey = "favourites";

const getFavoritesRaw = () => {
  const stored = localStorage.getItem(favouritesKey);
  return stored ? JSON.parse(stored) : [];
};

const saveFavorites = (list) => {
  localStorage.setItem(favouritesKey, JSON.stringify(list));
};

export const useFavourites = () => {
  const queryClient = useQueryClient();

  const addFavorite = useMutation({
    mutationFn: async (user) => {
      const list = getFavoritesRaw();
      const exists = list.some((u) => u.login === user.login);
      if (exists) return list;

      const newItem = {
        login: user.login,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
        addedAt: new Date().toISOString(),
      };

      const newList = [...list, newItem];
      saveFavorites(newList);
      return newList;
    },
    onMutate: async (user) => {
      await queryClient.cancelQueries({ queryKey: ["favorites"] });
      const previous = queryClient.getQueryData(["favorites"]) ?? [];

      const exists = previous.some((u) => u.login === user.login);
      const optimisticList = exists
        ? previous
        : [
            ...previous,
            {
              login: user.login,
              avatar_url: user.avatar_url,
              html_url: user.html_url,
              addedAt: new Date().toISOString(),
            },
          ];

      queryClient.setQueryData(["favorites"], optimisticList);
      return { previous };
    },
    onError: (err, user, ctx) => {
      queryClient.setQueryData(["favorites"], ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  const removeFavorite = useMutation({
    mutationFn: async (username) => {
      const list = getFavoritesRaw().filter((u) => u.login !== username);
      saveFavorites(list);
      return list;
    },
    onMutate: async (username) => {
      await queryClient.cancelQueries({ queryKey: ["favorites"] });
      const previous = queryClient.getQueryData(["favorites"]) ?? [];
      const optimisticList = previous.filter((u) => u.login !== username);
      queryClient.setQueryData(["favorites"], optimisticList);
      return { previous };
    },
    onError: (err, username, ctx) => {
      queryClient.setQueryData(["favorites"], ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  return { addFavorite, removeFavorite };
};