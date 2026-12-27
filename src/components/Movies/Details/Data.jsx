import { t } from "i18next";
import { Typography } from "neetoui";

import defaultImage from "../../../assets/image-not-found.avif";

export const Data = ({ data }) => {
  const fields = [
    { label: "director", value: data?.Director },
    { label: "actors", value: data?.Actors },
    { label: "boxOffice", value: data?.BoxOffice },
    { label: "year", value: data?.Year, fallback: "common.notAvailable" },
    { label: "runtime", value: data?.Runtime },
    { label: "language", value: data?.Language },
    { label: "rated", value: data?.Rated },
  ];

  const getValue = ({ label, value, fallback }) => {
    if (value && value !== "N/A") return value;

    return t(
      fallback ||
        `movies.details.no${label.charAt(0).toUpperCase() + label.slice(1)}`
    );
  };

  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
      <div className="col-span-1">
        <img
          alt={data?.Title}
          className="h-auto w-full rounded-lg object-cover shadow-sm"
          src={data?.Poster}
          onError={event => {
            event.target.onerror = null;
            event.target.src = defaultImage;
          }}
        />
      </div>
      <div className="col-span-2 space-y-2.5">
        <Typography
          className="italic text-gray-600"
          lineHeight="normal"
          style="body2"
        >
          {data?.Plot && data.Plot !== "N/A"
            ? data.Plot
            : t("movies.details.noPlot")}
        </Typography>
        {fields.map(field => (
          <Typography key={field.label} lineHeight="normal" style="body2">
            <strong>{t(`movies.details.${field.label}`)}</strong>{" "}
            {getValue(field)}
          </Typography>
        ))}
      </div>
    </div>
  );
};
