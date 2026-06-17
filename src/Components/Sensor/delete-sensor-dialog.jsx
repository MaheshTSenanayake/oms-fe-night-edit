import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";

function DeleteSensorDialog() {
  const {
    delete_sensor_dialog_open_state,
    delete_sensor_dialog_close,
    delete_sensor_loading_state,
    selected_sensor_for_delete,
    delete_selected_sensor,
    busy_sensors,
    sensor_in_progress,
  } = useMainContext();

  const [sensorCannotUpdate, setSensorCannotUpdate] = useState(false);

  useEffect(() => {
    if (busy_sensors.includes(selected_sensor_for_delete?.sensorId)) {
      setSensorCannotUpdate(true);
    } else {
      setSensorCannotUpdate(false);
    }
  }, [busy_sensors, selected_sensor_for_delete]);

  const handleDelete = () => {
    if (sensorCannotUpdate) {
      sensor_in_progress();
      return;
    }
    delete_selected_sensor(selected_sensor_for_delete?.sensorId);
  };

  return (
    <Dialog
      open={delete_sensor_dialog_open_state}
      onClose={delete_sensor_dialog_close}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "30px",
          width: "500px",
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{ bgcolor: "#4880FF1A", color: "#333333" }}
      >
        <Typography variant="h6" component="span">
          Are you sure you want to delete
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              paddingY: 1,
              borderBottom: "1px solid #E0E0E0",
              height: 30,
              paddingTop: 3,
            }}
          >
            <Typography sx={{ color: "#2C3E50", fontWeight: "bold" }}>
              Sensor Series
            </Typography>
            <Typography>{selected_sensor_for_delete.sensorSeries}</Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              paddingY: 1,
              borderBottom: "1px solid #E0E0E0",
              height: 30,
              paddingTop: 3,
            }}
          >
            <Typography sx={{ color: "#2C3E50", fontWeight: "bold" }}>
              Sensor Type
            </Typography>
            <Typography>{selected_sensor_for_delete.sensorType}</Typography>
          </Box>
        </Box>
        <Box
          sx={{
            paddingTop: 4,
            display: "flex",
            flexDirection: "row",
            gap: 2,
            justifyContent: "flex-end",
          }}
        >
          <Button
            sx={{
              backgroundColor: "#ff0004",
              color: "#FFFFFF",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#a1030c",
              },
              boxShadow: 0,
            }}
            variant="contained"
            onClick={handleDelete}
          >
            {delete_sensor_loading_state ? "Deleting..." : "Delete"}
          </Button>
          <Button
            sx={{
              backgroundColor: "#4880FF",
              color: "#FFFFFF",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#134ed6",
              },
              boxShadow: 0,
            }}
            variant="contained"
            onClick={delete_sensor_dialog_close}
          >
            Close
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteSensorDialog;
