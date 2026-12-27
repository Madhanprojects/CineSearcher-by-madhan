import { useStoreHistory } from "stores/useStoreHistory";

import Details from "./Details";
import Image from "./Image";

export const MovieCard = ({ setOpenDetails, movie }) => {
  const setSelectedMovie = useStoreHistory(store => store.setSelectedMovie);
  const setMoviesHistory = useStoreHistory(store => store.setMoviesHistory);

  const handleOnClick = movie => {
    setOpenDetails(movie);
    setSelectedMovie(movie);
    setMoviesHistory(movie);
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-lg bg-white p-4 shadow-md">
      <Image movie={movie} />
      <Details movie={movie} onClick={() => handleOnClick(movie)} />
    </div>
  );
};
