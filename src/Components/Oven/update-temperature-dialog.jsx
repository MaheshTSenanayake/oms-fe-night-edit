import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";

function UpdateTemperatureDialog() {
  const {
    update_oven_temperature_open_state,
    update_oven_temperature_dialog_close,
    selected_oven,
    update_temperature,
    update_temperature_loading,
  } = useMainContext();

  useEffect(() => {}, [update_temperature_loading]);

  const [temperature, setTemperature] = useState("");
  const [ovenName, setOvenName] = useState("");

  useEffect(() => {
    if (selected_oven) {
      setTemperature(selected_oven.temperature || "");
      setOvenName(selected_oven.oven_name || "");
    }
  }, [selected_oven]);

  const handleTemperatureChange = (e) => {
    setTemperature(e.target.value);
  };

  const handleNameChange = (e) => {
    setOvenName(e.target.value);
  };

  const reset = () => {
    setTemperature("");
    setOvenName("");
  };

  const handleSubmit = () => {
    const ovenData = {
      ovenId: selected_oven.oven_id,
      temperature: temperature,
      oven_name: ovenName,
    };
    update_temperature(ovenData);
    reset();
  };

  return (
    <Dialog
      open={update_oven_temperature_open_state}
      onClose={update_oven_temperature_dialog_close}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "30px",
          width: "690px",
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{ bgcolor: "#4880FF1A", color: "#333333" }}
      >
        <Typography variant="h6">Update Temperature</Typography>
      </DialogTitle>
      <DialogContent>
        <Box
          sx={{
            paddingTop: 4,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            name="name"
            label="Oven Name"
            variant="outlined" // Changed to outlined for consistency
            value={ovenName}
            onChange={handleNameChange}
            fullWidth
            sx={{ backgroundColor: "#F9F9F9" }} // Light background for better visibility
          />
          <TextField
            name="temperature"
            label="Oven Temperature"
            variant="outlined" // Changed to outlined for consistency
            value={temperature}
            onChange={handleTemperatureChange}
            fullWidth
            sx={{ backgroundColor: "#F9F9F9" }} // Light background for better visibility
          />

          <Box
            sx={{
              flexDirection: "row",
              paddingBottom: 2,
            }}
          >
            <Box sx={{ pt: 2, textAlign: "right" }}>
              <Button
                sx={{
                  backgroundColor: "#4880FF",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#5379d0",
                  },
                  boxShadow: 0,
                }}
                variant="contained"
                onClick={handleSubmit}
              >
                {update_temperature_loading ? "Updating..." : "Update"}
              </Button>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateTemperatureDialog;
