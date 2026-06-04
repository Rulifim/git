import { useInfiniteQuery } from "@tanstack/react-query";
import { searchRepos } from "../api/reposApi";

const PER_PAGE = 10;

export const useSearchRepos = (query) => {
  return useInfiniteQuery({
    queryKey: ["repos-search", query],
    queryFn: ({ pageParam = 1, signal }) =>
      searchRepos({ query, page: pageParam, perPage: PER_PAGE, signal }),
    enabled: !!query,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const loadedItems = allPages.length * PER_PAGE;
      const maxItems = Math.min(lastPage.total_count ?? 0, 1000);
      return loadedItems < maxItems ? allPages.length + 1 : undefined;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};