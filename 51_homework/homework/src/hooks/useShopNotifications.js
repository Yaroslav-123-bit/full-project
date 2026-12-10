import { toast } from "react-toastify";

function useShopNotifications() {
  const notifySuccess = (message) => {
    toast.success(message);
  };

  const notifyError = (message) => {
    toast.error(message);
  };

  const notifyWarning = (message) => {
    toast.warning(message);
  };

  return {
    notifySuccess,
    notifyError,
    notifyWarning,
  };
}

export default useShopNotifications;
