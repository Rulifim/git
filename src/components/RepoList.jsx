import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSearchRepos } from "./useSearchRepos";
import RepoListSkeleton from "./RepoListSkeleton";

const RepoList = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const initialQ = params.get("q") || "";

  const [search, setSearch] = useState(initialQ);

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useSearchRepos(search);

  useEffect(() => {
    // when URL changes (back/forward), sync search state
    const p = new URLSearchParams(location.search).get("q") || "";
    setSearch(p);
  }, [location.search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.elements.q.value.trim();
    setSearch(value);
    // update URL so return preserves state
    const sp = new URLSearchParams(location.search);
    if (value) sp.set("q", value);
    else sp.delete("q");
    sp.set("page", "1");
    navigate({ pathname: "/", search: sp.toString() }, { replace: true });
  };

  // update page param when pages change so current page is preserved
  useEffect(() => {
    const pages = data?.pages?.length ?? 0;
    const sp = new URLSearchParams(location.search);
    if (pages > 1) sp.set("page", String(pages));
    else sp.delete("page");
    navigate({ pathname: "/", search: sp.toString() }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.pages?.length]);

  const items = data?.pages.flatMap((page) => page.items) ?? [];
  if (isLoading) {
    return <RepoListSkeleton />;
  }
  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">GitHub Repo Search</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          name="q"
          defaultValue={search}
          placeholder="Поиск репозиториев..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded bg-blue-600 text-white"
        >
          Искать
        </button>
      </form>

      {isLoading ? (
        <div>Загрузка репозиториев...</div>
      ) : isError ? (
        <div className="text-red-600">
          Ошибка: {error?.message || "Не удалось загрузить репозитории"}
        </div>
      ) : !items.length ? (
        <div>Ничего не найдено</div>
      ) : (
        <>
          <ul className="space-y-3 mb-4">
            {items.map((repo) => (
              <li
                key={repo.id}
                className="rounded border border-gray-200 bg-white p-3"
              >
                <Link
                  to={`/repository/${repo.owner.login}/${repo.name}`}
                  state={{ from: location }}
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {repo.full_name}
                </Link>

                {repo.description && (
                  <p className="text-sm text-gray-700 mt-1">
                    {repo.description}
                  </p>
                )}

                <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-600">
                  <span>⭐ {repo.stargazers_count}</span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Открыть на GitHub
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex justify-center">
            <button
              onClick={() => fetchNextPage()}
              disabled={!hasNextPage || isFetchingNextPage}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              {isFetchingNextPage
                ? "Загрузка..."
                : hasNextPage
                ? "Загрузить ещё"
                : "Больше нет результатов"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default RepoList;