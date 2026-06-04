import React, { useState } from "react";
import { useSearchUsers } from "../hooks/useSearchUsers";
import { useFavoritesQuery } from "../hooks/useFavoritesQuery";
import { useFavourites } from "../hooks/useFavourites";

const PER_PAGE = 20;

const UserList = ({ search, onSelect }) => {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, isFetching } = useSearchUsers(
    search,
    page
  );
  const { data: favourites = [] } = useFavoritesQuery();
  const { addFavorite, removeFavorite } = useFavourites();

  const isFav = (login) => favourites.some((u) => u.login === login);
  const isMutating = addFavorite.isPending || removeFavorite.isPending;

  const onToggleFavorite = (user) => {
    if (isFav(user.login)) {
      removeFavorite.mutate(user.login);
    } else {
      addFavorite.mutate(user);
    }
  };

  React.useEffect(() => {
    setPage(1);
  }, [search]);

  if (isLoading) {
    return <div>Загрузка пользователей...</div>;
  }

  if (isError) {
    return <div>Ошибка загрузки пользователей</div>;
  }

  if (!data?.items?.length) {
    return <div>Пользователи не найдены</div>;
  }

  const totalCount = data.total_count || 0;
  const totalPages = Math.min(Math.ceil(totalCount / PER_PAGE), 50); 

  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Результаты поиска
          </h2>
          <p className="text-xs text-gray-500">
            Найдено примерно: {totalCount}
          </p>
        </div>
        <div className="text-xs text-gray-500">
          Страница {page} из {totalPages || 1}
        </div>
      </div>

      <div className="grid gap-4">
        {data.items.map((user) => (
          <div
            key={user.login}
            onClick={() => onSelect(user.login)}
            className="group cursor-pointer rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="h-14 w-14 rounded-full"
                />
                <div>
                  <div className="font-semibold">{user.login}</div>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Открыть профиль
                  </a>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(user);
                }}
                disabled={isMutating}
                className={`text-xs px-3 py-2 rounded-xl border transition ${
                  isMutating
                    ? "cursor-not-allowed bg-gray-200 border-gray-300 text-gray-500"
                    : isFav(user.login)
                      ? "bg-yellow-50 border-yellow-400 text-yellow-800 hover:bg-yellow-100"
                      : "bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {isMutating
                  ? "..."
                  : isFav(user.login)
                    ? "★ Убрать"
                    : "☆ Избранное"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        >
          ← Предыдущая
        </button>

        <div className="text-xs text-gray-500">
          {isFetching && <span>Обновление страницы…</span>}
        </div>

        <button
          onClick={() =>
            setPage((p) => (p < totalPages ? p + 1 : p))
          }
          disabled={page >= totalPages}
          className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        >
          Следующая →
        </button>
      </div>
    </div>
  );
};

export default UserList;