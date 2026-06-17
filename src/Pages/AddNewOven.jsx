import { useEffect } from "react";

import { Box } from "@mui/material";

import { useMainContext } from "../context/hooks/use-main-context";

import OvenView from "../Components/Oven/oven-view";
import MessageComponent from "../Components/Message/message-component";

function AddNewOven() {
  const { get_all_ovens } = useMainContext();

  useEffect(() => {
    get_all_ovens();
  }, [get_all_ovens]);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        width: "100vw",
        minHeight:"100vh"
      }}
    >
      <MessageComponent />
      <OvenView />
    </Box>
  );
}

export default AddNewOven;
