import { useState, useMemo, useEffect } from "react";

import PageLoader from "components/commons/PageLoader";
import { useFetchMovies } from "hooks/reactQuery/useMoviesApi";
import { t } from "i18next";
import { NoData } from "neetoui";
import { isEmpty } from "ramda";
import {
  useQueryParams,
  StringParam,
  NumberParam,
  withDefault,
} from "use-query-params";

import { MovieCard } from "./Card";
import MoviesPagination from "./Pagination";

import useDebounce from "../../../hooks/useDebounce";
import { INITIAL_PAGE, Default_search_para, PAGE_SIZE } from "../constants";
import { MovieDetails } from "../Details";

export const MoviesList = () => {
  const [openDetails, setOpenDetails] = useState(null);
  const [query, setQuery] = useQueryParams({
    s: withDefault(StringParam, Default_search_para),
    page: withDefault(NumberParam, INITIAL_PAGE),
    y: StringParam,
    type: StringParam,
  });

  const { s: searchedValue, page, y: yearFilter, type } = query;

  const debouncedSearch = useDebounce(searchedValue);

  const moviesParams = useMemo(() => {
    const params = {};

    if (debouncedSearch) {
      params.s = debouncedSearch;
      params.page = page;
    }

    if (yearFilter) params.y = yearFilter;

    if (type) params.type = type;

    return params;
  }, [debouncedSearch, page, yearFilter, type]);

  const handlePageNavigation = nextPage => {
    setQuery({ page: nextPage }, "replaceIn");
  };

  const { data, isFetching } = useFetchMovies(moviesParams);

  const moviesList = data?.Search || [];
  const totalMovies = Number(data?.totalResults) || 0;

  useEffect(() => {
    if (isFetching) return;

    if (!data?.totalResults || data?.Response === "False") {
      setQuery({ page: INITIAL_PAGE }, "replaceIn");

      return;
    }

    const totalPages = Math.ceil(Number(data.totalResults) / PAGE_SIZE);

    if (page > totalPages) {
      setQuery({ page: INITIAL_PAGE }, "replaceIn");
    }
  }, [page, data, isFetching, setQuery]);

  return (
    <>
      <div className="flex min-h-screen flex-row items-start gap-5">
        {isFetching && <PageLoader />}
        {isEmpty(moviesList) && !isFetching && (
          <NoData
            className="m-40 h-full w-full"
            title={t("common.noMoviesToShow")}
          />
        )}
        {!isFetching && (
          <div className="my-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {moviesList.map(movie => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                setOpenDetails={setOpenDetails}
              />
            ))}
          </div>
        )}
      </div>
      {totalMovies > PAGE_SIZE && (
        <MoviesPagination
          page={page}
          totalMovies={totalMovies}
          onPageChange={handlePageNavigation}
        />
      )}
      {openDetails && (
        <MovieDetails movie={openDetails} setOpenDetails={setOpenDetails} />
      )}
    </>
  );
};
