import React, { useState, useMemo } from "react";
import { useUserRepos } from "../hooks/useUserRepos";
import UserReposSkeleton from "./UserReposSkeleton";

const UserRepos = ({ username }) => {
  const { data: repos = [], isLoading, isError, error } = useUserRepos(username);

  const [withDescriptionOnly, setWithDescriptionOnly] = useState(false);
  const [minStars, setMinStars] = useState(0);

  const filteredRepos = useMemo(() => {
    return repos
      .filter((repo) =>
        withDescriptionOnly ? Boolean(repo.description) : true
      )
      .filter((repo) =>
        minStars > 0 ? repo.stargazers_count >= minStars : true
      );
  }, [repos, withDescriptionOnly, minStars]);

  if (!username) return null; 

  if (isLoading) {
    return <UserReposSkeleton />;
  }

  if (isError) {
    return (
      <div className="text-red-600">
        Ошибка загрузки репозиториев:{" "}
        {error?.message || "Попробуйте позже"}
      </div>
    );
  }

  if (!repos.length) {
    return <div>Репозитории не найдены</div>;
  }

  return (
    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Репозитории
        </h2>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={withDescriptionOnly}
            onChange={(e) => setWithDescriptionOnly(e.target.checked)}
          />
          Только с описанием
        </label>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          Мин. звёзд:
          <input
            type="number"
            min={0}
            value={minStars}
            onChange={(e) =>
              setMinStars(Number(e.target.value) || 0)
            }
            className="w-20 rounded border border-gray-300 px-2 py-1 text-sm"
          />
        </label>
      </div>

      {!filteredRepos.length ? (
        <div className="text-sm text-gray-500">
          Нет репозиториев, подходящих под выбранные фильтры
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredRepos.map((repo) => (
            <li
              key={repo.id}
              className="rounded-xl border border-gray-200 bg-gray-50 p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {repo.name}
                  </div>
                  <div className="text-xs text-gray-600">
                    {repo.description || "Без описания"}
                  </div>
                </div>
                <div className="flex flex-col items-end text-xs text-gray-600">
                  <span>⭐ {repo.stargazers_count}</span>
                  <span>Язык: {repo.language || "—"}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserRepos;