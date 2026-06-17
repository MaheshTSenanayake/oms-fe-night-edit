import { useEffect } from "react";

import { Box } from "@mui/material";

import { useMainContext } from "../context/hooks/use-main-context";

import SensorView from "../Components/Sensor/sensor-view";
import MessageComponent from "../Components/Message/message-component";

function AddNewSensor() {
  const { get_all_sensors, get_pending_process } = useMainContext();

  useEffect(() => {
    get_pending_process();
    get_all_sensors();
  }, [get_all_sensors, get_pending_process]);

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
      <SensorView />
    </Box>
  );
}

export default AddNewSensor;
