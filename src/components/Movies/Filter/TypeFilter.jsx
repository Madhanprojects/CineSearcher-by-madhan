import { t } from "i18next";
import { Checkbox, Label } from "neetoui";

import { MOVIE, SERIES } from "./constants";

const TypeFilter = ({ typeFilter, typeError, onCheckbox }) => (
  <div>
    <Label className="m-2">{t("movies.filter.typeLabel")}</Label>
    <div className="flex items-center">
      <div className="m-4 flex gap-4">
        <Label htmlFor="movies">{t("movies.filter.movies")}</Label>
        <Checkbox
          checked={typeFilter[MOVIE]}
          id="movies"
          onChange={() => onCheckbox(MOVIE)}
        />
      </div>
      <div className="m-4 flex gap-4">
        <Label htmlFor="series">{t("movies.filter.series")}</Label>
        <Checkbox
          checked={typeFilter[SERIES]}
          id="series"
          onChange={() => onCheckbox(SERIES)}
        />
      </div>
    </div>
    {typeError && (
      <div className="flex justify-center text-sm text-red-600">
        {typeError}
      </div>
    )}
  </div>
);

export default TypeFilter;
