import { t } from "i18next";
import { NoData } from "neetoui";
import { isEmpty } from "ramda";

import Item from "./Item";

const List = ({ moviesHistory, selectedMovie, onDelete }) => {
  if (isEmpty(moviesHistory)) {
    return <NoData className="w-full" title={t("history.noHistory")} />;
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      {moviesHistory.map(movie => (
        <Item
          isSelected={selectedMovie?.imdbID === movie.imdbID}
          key={movie.imdbID}
          movie={movie}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default List;
