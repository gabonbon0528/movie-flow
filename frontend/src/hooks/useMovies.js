import useSWRInfinite from "swr/infinite";
import axios from "axios";

const fetcher = (url) => axios.get(url).then((res) => res.data);
const options = { initialSize: 1 };

export const useMovies = () => {
  const getKey = (pageIndex, previousPageData) => {
    if (previousPageData && !previousPageData.results.length) return null;
    return `/api/movies/popular?page=${pageIndex + 1}`;
  };
  const { data, error, isLoading, isValidating, mutate, size, setSize } =
    useSWRInfinite(getKey, fetcher, options);

  const movies = data?.flatMap((page) => page.results) || [];
  const isLoadingInitial = !data && !error;
  const isLoadingMore =
    isLoadingInitial ||
    (size > 0 && data && typeof data[size - 1] === "undefined");
  const isEmpty = data?.[0]?.results?.length === 0;
  const isReachingEnd = isEmpty || (data && data[data.length - 1].length < 20);

  return {
    movies,
    isLoadingInitial,
    isLoadingMore,
    isEmpty,
    isReachingEnd,
    setSize,
  };
};
