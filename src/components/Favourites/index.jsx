import Header from "components/commons/Header";
import { t } from "i18next";
import { NoData } from "neetoui";
import { isEmpty } from "ramda";
import { useStoreFavorites } from "stores/useStoreFavorites";

import FavoriteMovie from "./FavouriteMovie";

export const Favourites = () => {
  const favoriteMovies = useStoreFavorites(state => state.favoriteMovies);

  return (
    <>
      <Header />
      <div className="mx-24 flex flex-col gap-4 p-8">
        {isEmpty(favoriteMovies) && (
          <NoData
            className="mt-40 h-full w-full"
            title={t("common.noMoviesToShow")}
          />
        )}
        {favoriteMovies.map(movie => (
          <FavoriteMovie key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </>
  );
};
