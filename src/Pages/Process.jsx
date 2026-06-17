import { useEffect } from "react";

import { Box } from "@mui/material";

import { useMainContext } from "../context/hooks/use-main-context";

import ProcessView from "../Components/Process/process-view";
import MessageComponent from "../Components/Message/message-component";

function Process() {
  const { get_all_process } = useMainContext();

  useEffect(() => {
    get_all_process();
  }, [get_all_process]);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        height: "100vh",
        width: "100vw",
      }}
    >
      <MessageComponent />
      <ProcessView />
    </Box>
  );
}

export default Process;
