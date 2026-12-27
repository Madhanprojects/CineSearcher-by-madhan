import { t } from "i18next";
import { Rating } from "neetoicons";
import { Button, Modal, Typography, Tag, Tooltip } from "neetoui";

export const Header = ({ data, isFavorite, handleOnClick }) => (
  <Modal.Header>
    <div className="flex items-center">
      <Typography style="h1">
        <strong>{data?.Title}</strong>
      </Typography>
      <Tooltip
        position="right"
        content={
          isFavorite
            ? t("movies.details.removeFromFavourites")
            : t("movies.details.addToFavourites")
        }
      >
        <Button
          className="ml-2 flex items-center"
          style="text"
          onClick={() => handleOnClick(data)}
        >
          <Rating fill={isFavorite ? "black" : "None"} />
        </Button>
      </Tooltip>
    </div>
    <div className="mt-2 flex flex-wrap gap-2">
      {data?.Genre?.split(", ").map(genre => (
        <Tag key={genre} label={genre} style="secondary" />
      ))}
    </div>
  </Modal.Header>
);
