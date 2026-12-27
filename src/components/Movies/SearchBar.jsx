import { useEffect } from "react";

import { t } from "i18next";
import { Search } from "neetoicons";
import { Input } from "neetoui";
import { useQueryParams, StringParam, withDefault } from "use-query-params";

import { FilterComponent } from "./Filter";

export const SearchBar = () => {
  const [query, setQuery] = useQueryParams({
    s: withDefault(StringParam, ""),
  });

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === "/" && event.target.tagName !== "INPUT") {
        event.preventDefault();

        document
          .getElementById("movie-search")
          ?.querySelector("input")
          ?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearch = event => {
    setQuery({ s: event.target.value, page: 1 }, "replaceIn");
  };

  return (
    <div className="flex">
      <div className="flex-1" id="movie-search">
        <Input
          className="w-full"
          placeholder={t("movies.searchPlaceholder")}
          prefix={<Search />}
          value={query.s}
          onChange={handleSearch}
        />
      </div>
      <div style={{ width: "20px" }}>
        <FilterComponent />
      </div>
    </div>
  );
};
