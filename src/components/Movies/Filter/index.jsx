import { useState } from "react";

import { t } from "i18next";
import { Filter } from "neetoicons";
import { Dropdown } from "neetoui";
import {
  useQueryParams,
  StringParam,
  NumberParam,
  withDefault,
} from "use-query-params";

import { MOVIE, SERIES } from "./constants";
import TypeFilter from "./TypeFilter";
import YearFilter from "./YearFilter";

import { INITIAL_PAGE } from "../constants";

export const FilterComponent = () => {
  const [query, setQuery] = useQueryParams({
    y: StringParam,
    type: StringParam,
    page: withDefault(NumberParam, INITIAL_PAGE),
  });

  const { y: yearFilter, type } = query;

  const [year, setYear] = useState(yearFilter || "");
  const [yearError, setYearError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [typeError, setTypeError] = useState("");

  const { Menu, Divider } = Dropdown;

  const typeFilter = {
    [MOVIE]: type !== SERIES,
    [SERIES]: type !== MOVIE,
  };

  const handleQueryChange = params => {
    setQuery(
      {
        ...params,
        page: INITIAL_PAGE,
      },
      "replaceIn"
    );
  };

  const handleClose = () => {
    handleQueryChange({
      y: undefined,
      type: undefined,
    });

    setYear("");
    setYearError("");
    setTypeError("");
    setIsOpen(false);
  };

  const getSelectedType = filters => {
    if (filters[MOVIE] === filters[SERIES]) {
      return undefined;
    }

    return filters[MOVIE] ? MOVIE : SERIES;
  };

  const handleCheckbox = inputType => {
    const updatedFilters = {
      ...typeFilter,
      [inputType]: !typeFilter[inputType],
    };

    if (!updatedFilters[MOVIE] && !updatedFilters[SERIES]) {
      setTypeError(t("movies.filter.typeError"));

      return;
    }

    setTypeError("");

    handleQueryChange({
      type: getSelectedType(updatedFilters),
    });
  };

  return (
    <Dropdown
      buttonStyle="secondary"
      closeOnSelect={false}
      icon={Filter}
      isOpen={isOpen}
      onClick={() => setIsOpen(prev => !prev)}
    >
      <Menu className="align-center flex w-80 max-w-none flex-col p-4">
        <YearFilter
          setYear={setYear}
          setYearError={setYearError}
          year={year}
          yearError={yearError}
          onClose={handleClose}
          onQueryChange={handleQueryChange}
        />
        <Divider />
        <TypeFilter
          typeError={typeError}
          typeFilter={typeFilter}
          onCheckbox={handleCheckbox}
        />
      </Menu>
    </Dropdown>
  );
};
