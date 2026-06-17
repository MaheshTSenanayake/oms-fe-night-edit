import { Alert, Snackbar } from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";

const MessageComponent = () => {
  const { close_message, message_data, open_message_status } = useMainContext();

  const handleCloseMessage = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    close_message();
  };
  return (
    <Snackbar
      open={open_message_status}
      autoHideDuration={3000}
      onClose={handleCloseMessage}
    >
      <Alert
        onClose={handleCloseMessage}
        severity={message_data.severity}
        variant="filled"
      >
        {message_data.message}
      </Alert>
    </Snackbar>
  );
};

export default MessageComponent;
