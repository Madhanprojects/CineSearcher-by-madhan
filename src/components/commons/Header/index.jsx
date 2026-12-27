import { t } from "i18next";
import { Typography } from "neetoui";
import { useLocation } from "react-router-dom";

import { NAV_ITEMS } from "./constants";
import NavItem from "./NavItem";

export const Header = () => {
  const location = useLocation();

  return (
    <div className="sticky top-0 z-50 w-full bg-white">
      <div className="flex flex-row items-center gap-10 p-3">
        <div className="flex items-center">
          <Typography className="text-blue-600" style="h1" weight="bold">
            {t("common.appName.cine")}
          </Typography>
          <Typography className="text-black" style="h1" weight="bold">
            {t("common.appName.searcher")}
          </Typography>
        </div>
        <div className="flex flex-1 gap-5">
          {NAV_ITEMS.map(item => (
            <NavItem
              exact={item.exact}
              key={item.pathname}
              label={t(item.label)}
              to={{
                pathname: item.pathname,
                search: location.search,
              }}
            />
          ))}
        </div>
      </div>
      <hr className="m-3" />
    </div>
  );
};
export default Header;
