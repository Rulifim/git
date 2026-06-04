import { useQuery } from "@tanstack/react-query";
import { searchUsers } from "../api/api";

export const useSearchUsers = (search, page) => {
  return useQuery({
    queryKey: ["users", search, page],
    queryFn: ({ signal }) => searchUsers(search, page, signal),
    enabled: !!search,
    keepPreviousData: true,
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};