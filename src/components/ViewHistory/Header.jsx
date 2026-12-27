import { t } from "i18next";
import { Button, Typography } from "neetoui";

const Header = ({ isHistoryEmpty, onClearAll }) => (
  <div className="flex items-center justify-between p-4">
    <Typography className="mb-5 " style="h3" weight="bold">
      {t("history.title")}
    </Typography>
    <Button
      className="bg-white font-bold"
      disabled={isHistoryEmpty}
      style="danger-text"
      onClick={onClearAll}
    >
      {t("history.clearAll")}
    </Button>
  </div>
);

export default Header;
