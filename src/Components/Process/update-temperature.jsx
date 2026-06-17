import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  InputAdornment,
  TextField,
} from "@mui/material";
import { useState } from "react";

import { useMainContext } from "../../context/hooks/use-main-context";

function UpdateTemperature() {
  const {
    update_temperature_open_state,
    update_temperature_close,
    update_process_temperature,
  } = useMainContext();

  const [temperature, setTemperature] = useState("");

  const handleTemperature = (e) => {
    setTemperature(e.target.value);
  };

  const updateTemperature = () => {
    update_process_temperature({
      processId: update_temperature_open_state.processId,
      tempValue: temperature,
    });
    setTemperature("");
  };

  return (
    <Dialog
      open={update_temperature_open_state?.status || false}
      onClose={update_temperature_close}
    >
      <DialogTitle>Change Temperature</DialogTitle>
      <DialogContent>
        <Box sx={{ flexDirection: "column" }}>
          <Box
            sx={{
              flexDirection: "column",
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
              paddingBottom: 2,
            }}
          >
            <TextField
              label="Temperature"
              name="temperature"
              id="outlined-start-adornment"
              sx={{ m: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">°C</InputAdornment>
                ),
              }}
              type="number"
              inputProps={{ step: "any" }}
              onChange={handleTemperature}
              value={temperature}
            />
          </Box>
          <Box
            sx={{
              flexDirection: "row",
              paddingBottom: 2,
            }}
          >
            <Button
              sx={{
                backgroundColor: "#a9047a",
                boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.6)",
                "&:hover": {
                  backgroundColor: "#cb3da3",
                  boxShadow: "0px 6px 8px rgba(0, 0, 0, 0.7)",
                },
              }}
              variant="contained"
              onClick={updateTemperature}
            >
              Update Temperature
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateTemperature;
