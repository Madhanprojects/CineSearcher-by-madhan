import { useEffect } from "react";

import useDebounce from "hooks/useDebounce";
import { t } from "i18next";
import { Close } from "neetoicons";
import { Button, Input, Label } from "neetoui";

import { CHECKOUT_FORM_VALIDATION_SCHEMA } from "../constants";

const YearFilter = ({
  year,
  yearError,
  setYear,
  setYearError,
  onQueryChange,
  onClose,
}) => {
  const debouncedYear = useDebounce(year);

  useEffect(() => {
    try {
      const validated = CHECKOUT_FORM_VALIDATION_SCHEMA.validateSync({
        year: debouncedYear,
      });

      onQueryChange({
        y: validated.year || undefined,
      });

      setYearError("");
    } catch (error) {
      setYearError(error.message);
    }
  }, [debouncedYear]);

  const handleFilterYear = event => {
    setYear(event.target.value);
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "16px",
        boxSizing: "border-box",
      }}
    >
      <div className="flex justify-between">
        <Label htmlFor="filter-year">Year:</Label>
        <Button size="small" style="secondary" onClick={onClose}>
          <Close />
        </Button>
      </div>
      <Input
        className="m-3"
        error={yearError}
        id="filter-year"
        placeholder={t("movies.filter.yearPlaceholder")}
        type="number"
        value={year}
        onChange={handleFilterYear}
      />
    </div>
  );
};

export default YearFilter;
