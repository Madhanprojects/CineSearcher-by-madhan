import React from "react";

import PageLoader from "components/commons/PageLoader";
import { useFetchMovieDetails } from "hooks/reactQuery/useMoviesApi";
import { Modal } from "neetoui";
import { useStoreFavorites } from "stores/useStoreFavorites";
import { useShallow } from "zustand/shallow";

import { Data } from "./Data";
import { Header } from "./Header";

export const MovieDetails = ({ movie, setOpenDetails }) => {
  const { setFavoriteMovies, favoriteMovies } = useStoreFavorites(
    useShallow(state => ({
      setFavoriteMovies: state.setFavoriteMovies,
      favoriteMovies: state.favoriteMovies,
    }))
  );

  const movieDetailsParams = { i: movie.imdbID };
  const { data, isLoading } = useFetchMovieDetails(movieDetailsParams);
  const handleClose = () => {
    setOpenDetails(null);
  };

  const isFavorite = favoriteMovies.some(
    mov => mov?.imdbID && mov.imdbID.trim() === data?.imdbID?.trim()
  );

  const handleOnClick = data => {
    setFavoriteMovies(data);
  };

  return (
    <Modal isOpen={Boolean(movie)} size="large" onClose={handleClose}>
      {isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <PageLoader />
        </div>
      ) : (
        <>
          <Header
            data={data}
            handleOnClick={handleOnClick}
            isFavorite={isFavorite}
          />
          <Modal.Body className="space-y-2">
            <Data data={data} />
          </Modal.Body>
        </>
      )}
    </Modal>
  );
};
