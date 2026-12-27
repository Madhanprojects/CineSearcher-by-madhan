import { t } from "i18next";
import { Alert } from "neetoui";

const ClearAlert = ({ isOpen, onClose, onSubmit }) => (
  <Alert
    cancelButtonLabel={t("history.clearAlert.cancel")}
    isOpen={isOpen}
    message={t("history.clearAlert.message")}
    size="large"
    submitButtonLabel={t("history.clearAlert.submit")}
    title={t("history.clearAlert.title")}
    onClose={onClose}
    onSubmit={onSubmit}
  />
);

export default ClearAlert;
