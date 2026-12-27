import { QUERY_KEYS } from "constants/query";

import moviesApi from "apis/movies";
import { useQuery } from "react-query";

export const useFetchMovies = params =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIES, params],

    queryFn: () => moviesApi.fetch(params),

    enabled: Boolean(params),
  });

export const useFetchMovieDetails = params =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIEDETAILS, params],

    queryFn: () => moviesApi.show(params),

    enabled: Boolean(params),
  });
