import { t } from "i18next";
import { Typography } from "neetoui";
import { Trans } from "react-i18next";

const FavoriteMovie = ({ movie }) => (
  <div className="my-1 box-border flex h-16 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-5 py-1 text-center font-bold shadow-md">
    <Typography className="truncate" style="h4" weight="bold">
      {movie.Title}
    </Typography>
    <Typography className="whitespace-nowrap text-gray-400" style="body1">
      {movie.imdbRating !== "N/A" ? (
        <Trans
          components={{ bold: <strong /> }}
          i18nKey="favourites.imdbRating"
          values={{ rating: movie.imdbRating }}
        />
      ) : (
        t("favourites.ratingNotAvailable")
      )}
    </Typography>
  </div>
);

export default FavoriteMovie;
