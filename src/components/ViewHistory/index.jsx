import { useEffect, useState } from "react";

import { useStoreHistory } from "stores/useStoreHistory";
import { useShallow } from "zustand/shallow";

import ClearAlert from "./ClearAlert";
import DeleteAlert from "./DeleteAlert";
import Header from "./Header";
import List from "./List";

export const ViewHistory = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [alertType, setAlertType] = useState("");
  const [movieToBeDeleted, setMovieToBeDeleted] = useState(null);

  const { moviesHistory, selectedMovie, clearHistory, removeMovieFromHistory } =
    useStoreHistory(
      useShallow(state => ({
        moviesHistory: state.moviesHistory,
        selectedMovie: state.selectedMovie,
        clearHistory: state.clearHistory,
        removeMovieFromHistory: state.removeMovieFromHistory,
      }))
    );

  useEffect(() => {
    if (selectedMovie) {
      document.getElementById(selectedMovie.imdbID)?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedMovie, moviesHistory]);

  const handleClick = (type, movie = null) => {
    setAlertType(type);
    setMovieToBeDeleted(movie);
    setIsOpen(true);
  };

  const handleOnSubmit = () => {
    if (alertType === "delete" && movieToBeDeleted) {
      removeMovieFromHistory(movieToBeDeleted.imdbID);
    } else {
      clearHistory();
    }

    setIsOpen(false);
  };

  return (
    <>
      <div className="flex h-full flex-col">
        <Header
          isHistoryEmpty={moviesHistory.length === 0}
          onClearAll={() => handleClick("clear")}
        />
        <List
          moviesHistory={moviesHistory}
          selectedMovie={selectedMovie}
          onDelete={movie => handleClick("delete", movie)}
        />
      </div>
      {alertType === "clear" && (
        <ClearAlert
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onSubmit={handleOnSubmit}
        />
      )}
      {alertType === "delete" && (
        <DeleteAlert
          isOpen={isOpen}
          movie={movieToBeDeleted}
          onClose={() => setIsOpen(false)}
          onSubmit={handleOnSubmit}
        />
      )}
    </>
  );
};
