import React, { useState } from "react";
import { useFavoritesQuery } from "../hooks/useFavoritesQuery";
import { useFavourites } from "../hooks/useFavourites";

const Favourites = ({ onSelect }) => {
  const [sortBy, setSortBy] = useState("date");
  const {
    data: favourites = [],
    isLoading,
    isError,
  } = useFavoritesQuery(sortBy);
  const { removeFavorite } = useFavourites();

  if (isLoading) return <div>Загрузка избранных...</div>;
  if (isError)
    return (
      <div className="text-red-600">
        Ошибка загрузки избранных
      </div>
    );
  if (!favourites.length)
    return <div>Нет избранных пользователей</div>;

  return (
    <div className="mb-6 rounded-2xl border border-yellow-200 bg-yellow-50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-yellow-900">
          Избранные
        </h2>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-lg border border-yellow-300 bg-white px-2 py-1 text-xs"
        >
          <option value="date">По дате добавления</option>
          <option value="name">По имени</option>
        </select>
      </div>

      <ul className="space-y-2">
        {favourites.map((user) => (
          <li
            key={user.login + user.addedAt}
            className="flex items-center justify-between rounded-xl bg-white p-2"
          >
            <div
              onClick={() => onSelect(user.login)}
              className="flex cursor-pointer items-center gap-2"
            >
              <img
                src={user.avatar_url}
                alt={user.login}
                className="h-8 w-8 rounded-full"
              />
              <div>
                <div className="text-sm font-medium">
                  {user.login}
                </div>
                <div className="text-[10px] text-gray-500">
                  Добавлен:{" "}
                  {user.addedAt
                    ? new Date(user.addedAt).toLocaleString()
                    : "—"}
                </div>
              </div>
            </div>

            <button
              onClick={() => removeFavorite.mutate(user.login)}
              className="rounded-lg bg-red-500 px-2 py-1 text-xs text-white"
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Favourites;