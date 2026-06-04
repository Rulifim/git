import React from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchRepo, fetchContributors } from "../api/reposApi";

const RepositoryDetails = () => {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { search } = location;
  const searchParams = new URLSearchParams(search);

  const owner = params.owner ?? searchParams.get("owner");
  const repo = params.repo ?? searchParams.get("repo");

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["repo", owner, repo],
    queryFn: () => fetchRepo(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const {
    data: contributors,
    isLoading: isLoadingContrib,
    isError: isErrorContrib,
    error: errorContrib,
  } = useQuery({
    queryKey: ["contributors", owner, repo],
    queryFn: () => fetchContributors(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const from = location.state?.from;
  const handleBack = () => {
    if (from) navigate(from);
    else navigate("/");
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <button onClick={handleBack} className="text-blue-500 hover:underline">
        ← Назад к поиску
      </button>

      <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        {(!owner || !repo) && (
          <div className="text-red-600">
            Не указан владелец или имя репозитория в адресе.
          </div>
        )}

        {isLoading && <div>Загрузка данных репозитория...</div>}

        {isError && (
          <div className="text-red-600">
            Ошибка: {error?.message || "Не удалось загрузить репозиторий"}
          </div>
        )}

        {data && (
          <div>
            <h1 className="text-2xl font-bold mb-3">{data.full_name}</h1>
            {data.description && (
              <p className="text-gray-700 mb-4">{data.description}</p>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-sm text-gray-500">Звёзд</div>
                <div className="text-xl font-semibold">{data.stargazers_count}</div>
              </div>
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-sm text-gray-500">Форков</div>
                <div className="text-xl font-semibold">{data.forks_count}</div>
              </div>
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-sm text-gray-500">Open issues</div>
                <div className="text-xl font-semibold">{data.open_issues_count}</div>
              </div>
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-sm text-gray-500">Язык</div>
                <div className="text-xl font-semibold">{data.language || "—"}</div>
              </div>
            </div>

            <div className="mt-6 space-y-2 text-sm text-gray-600">
              <div>Дата создания: {formatDate(data.created_at)}</div>
              <div>Последнее обновление: {formatDate(data.updated_at)}</div>
            </div>

            <a
              href={data.html_url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Открыть на GitHub
            </a>

            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-3">Участники</h2>

              {isLoadingContrib ? (
                <div>Загрузка участников...</div>
              ) : isErrorContrib ? (
                <div className="text-red-600">Ошибка: {errorContrib?.message}</div>
              ) : !contributors || contributors.length === 0 ? (
                <div>Участников не найдено</div>
              ) : (
                <ul className="space-y-2">
                  {contributors.map((c) => (
                    <li key={c.id} className="flex items-center gap-3">
                      <img src={c.avatar_url} alt={c.login} className="h-8 w-8 rounded-full" />
                      <a className="text-blue-600 hover:underline" href={c.html_url} target="_blank" rel="noreferrer">{c.login}</a>
                      <span className="text-sm text-gray-600">• {c.contributions} комм.</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RepositoryDetails;
