import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";
import { useEffect, useState } from "react";

function NextStepDialog() {
  const {
    close_next_step_dialog,
    next_step_dialog_open_state,
    nextStepData,
    start_next_step_loading_id,
    start_next_step,
  } = useMainContext();

  const initialStepData = {
    processId: "",
    ovenNumber: "",
    temperature: "",
  };

  const [ovens, setOvens] = useState([]);
  const [processId, setProcessId] = useState("");
  const [stepData, setStepData] = useState(initialStepData);
  const [ovenNumberErrState, setOvenNumberErrState] = useState(false);
  const [ovenNumberErrMsg, setOvenNumberErrMsg] = useState("");

  const reset = () => {
    setOvens([]);
    setProcessId("");
    setStepData(initialStepData);
  };

  useEffect(() => {
    setOvens(nextStepData?.ovens || []);
    setProcessId(nextStepData?.processId || "");
  }, [nextStepData, start_next_step_loading_id]);

  const handleOvenSelecting = (e) => {
    setOvenNumberErrState(false);
    setOvenNumberErrMsg("");
    setStepData((prevState) => ({
      ...prevState,
      ovenNumber: e.target.value,
      temperature: nextStepData.temperature,
      processId: processId,
    }));
  };

  const handleSubmit = () => {
    if (stepData.ovenNumber === "") {
      setOvenNumberErrState(true);
      setOvenNumberErrMsg("Select Oven");
      return;
    }

    start_next_step(stepData);
    reset();
  };

  return (
    <Dialog
      open={next_step_dialog_open_state}
      onClose={close_next_step_dialog}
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
        <Typography variant="h6">Move To Next Step</Typography>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ flexDirection: "column" }}>
          <Typography variant="subtitle1" color="textSecondary" gutterBottom>
            Select oven number
          </Typography>
          <Box sx={{ display: "flex", gap: 2, pb: 2 }}>
            <TextField
              name="ovenNumber"
              select
              label="Oven Number"
              variant="outlined"
              fullWidth
              onChange={handleOvenSelecting}
              value={stepData.ovenNumber}
              error={ovenNumberErrState}
              helperText={ovenNumberErrMsg}
            >
              {ovens.map((oven, index) => (
                <MenuItem key={index} value={oven.oven_name}>
                  {oven.oven_name}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ pt: 2, textAlign: "right" }}>
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                backgroundColor: "#4880FF",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#5379d0",
                },
                boxShadow: 0,
              }}
            >
              {start_next_step_loading_id === processId
                ? "Moving..."
                : "Move to next step"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default NextStepDialog;
