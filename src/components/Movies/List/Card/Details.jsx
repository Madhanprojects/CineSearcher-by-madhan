import { t } from "i18next";
import { capitalize } from "neetocist";
import { Typography, Button } from "neetoui";

const Details = ({ movie, onClick }) => (
  <div className="mt-4 flex flex-1 flex-col justify-between">
    <div>
      <Typography className="truncate font-bold" title={movie.Title}>
        {movie.Title}
      </Typography>
      <Typography className="my-3 text-gray-600" style="body1">
        {capitalize(movie.Type)} • {movie.Year}
      </Typography>
    </div>
    <Button
      className="view-button mt-2 w-full justify-center"
      onClick={onClick}
    >
      {t("movies.card.viewDetails")}
    </Button>
  </div>
);

export default Details;
