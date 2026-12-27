import { t } from "i18next";
import { Alert } from "neetoui";
import { Trans } from "react-i18next";

const DeleteAlert = ({ isOpen, movie, onClose, onSubmit }) => (
  <Alert
    cancelButtonLabel={t("history.clearAlert.cancel")}
    isOpen={isOpen}
    size="large"
    submitButtonLabel={t("history.deleteAlert.submit")}
    message={
      <Trans
        components={{ bold: <strong /> }}
        i18nKey="history.deleteAlert.message"
        values={{
          DeleteElementTitle: movie?.Title,
        }}
      />
    }
    title={
      <Trans
        components={{ bold: <strong /> }}
        i18nKey="history.deleteAlert.title"
        values={{
          DeleteElementTitle: movie?.Title,
        }}
      />
    }
    onClose={onClose}
    onSubmit={onSubmit}
  />
);

export default DeleteAlert;
