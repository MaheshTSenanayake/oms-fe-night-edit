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

import Iconify from "../Iconify/iconify";

function AddSensorDialog() {
  const {
    add_new_sensor_dialog_close,
    add_new_sensor_open_state,
    add_new_sensor,
    add_new_sensor_loading_state,
  } = useMainContext();

  const [sensorSeries, setSensorSeries] = useState("");
  const [sensorType, setSensorType] = useState("");
  const [steps, setSteps] = useState([]);
  const [activeAddSensorButton, setActiveAddSensorButton] = useState(true);
  const [sensorSeriesErrMsg, setSensorSeriesErrMsg] = useState("");
  const [sensorSeriesErrStatus, setSensorSeriesErrStatus] = useState(false);
  const [sensorTypeErrMsg, setSensorTypeErrMsg] = useState("");
  const [sensorTypeErrStatus, setSensorTypeErrStatus] = useState(false);
  const [stepErrStatus, setStepErrStatus] = useState(false);
  const [stepErrMsg, setStepErrMsg] = useState("");

  useEffect(() => {
    if (!sensorSeries && sensorType) {
      setSensorSeriesErrMsg("Add sensor series");
      setSensorTypeErrMsg("");
      setSensorSeriesErrStatus(true);
      setSensorTypeErrStatus(false);
      setActiveAddSensorButton(true);
    } else if (sensorSeries && !sensorType) {
      setSensorSeriesErrMsg("");
      setSensorTypeErrMsg("Add sensor type");
      setSensorSeriesErrStatus(false);
      setSensorTypeErrStatus(true);
      setActiveAddSensorButton(true);
    } else if (sensorSeries && sensorType) {
      setSensorSeriesErrMsg("");
      setSensorTypeErrMsg("");
      setSensorSeriesErrStatus(false);
      setSensorTypeErrStatus(false);
      setActiveAddSensorButton(false);
    } else if (!sensorSeries && !sensorType) {
      setActiveAddSensorButton(true);
    }

    if (steps.length === 0) {
      setStepErrMsg("Add at least one step");
      setStepErrStatus(false);
    } else {
      const errorSteps = steps.filter(
        (step) =>
          step.temperature === "" &&
          step?.durationHours === "" &&
          step?.durationMinute === "",
      );

      if (errorSteps.length === 0) {
        setStepErrMsg("");
        setStepErrStatus(true);
        setActiveAddSensorButton(false);
      } else {
        setStepErrMsg("Complete step data");
        setStepErrStatus(false);
      }
    }
  }, [
    sensorSeries,
    sensorType,
    stepErrMsg,
    steps,
    add_new_sensor_loading_state,
  ]);

  const handleSeriesChange = (e) => {
    setSensorSeries(e.target.value);
  };

  const handleTypeChange = (e) => {
    setSensorType(e.target.value);
  };

  const handleSubmit = () => {
    if (!sensorSeries && !sensorType) {
      setSensorSeriesErrMsg("All fields are required");
      setSensorTypeErrMsg("All fields are required");
      setSensorSeriesErrStatus(true);
      setSensorTypeErrStatus(true);
      return;
    }

    const stepsData = steps.map((step) => {
      return {
        stepNumber: step?.stepNumber,
        temperature: step.temperature,
        duration: `${step?.durationHours || "00"}:${
          step?.durationMinute || "00"
        }`,
      };
    });

    const sensorData = {
      sensorSeries,
      sensorType,
      stepSeries: stepsData,
    };

    if (stepErrStatus) {
      add_new_sensor(sensorData);
      reset();
    }
  };

  const reset = () => {
    setSensorSeries("");
    setSensorType("");
    setSteps([]);
  };

  const handleAddStep = () => {
    setStepErrStatus(false);
    setStepErrMsg("");
    const stepNumber = steps.length + 1;
    setSteps((prevState) => [
      ...prevState,
      {
        stepNumber: stepNumber,
        durationHours: "",
        durationMinute: "",
        temperature: "",
      },
    ]);
  };

  const handleTemperatureChange = (index, e) => {
    const updatedSteps = steps.map((step, i) =>
      i === index ? { ...step, temperature: e.target.value } : step,
    );
    setSteps(updatedSteps);
  };

  const handleTimeChange = (index, e) => {
    const { name, value } = e.target;

    const updatedSteps = steps.map((step, i) => {
      if (i === index) {
        if (name === "hour") {
          step.durationHours = value;
        } else if (name === "minute") {
          step.durationMinute = value;
        }
        return step;
      }
      return step;
    });

    setSteps(updatedSteps);
  };

  const removeStep = (stepNumber) => {
    const newSteps = steps.filter((step) => step?.stepNumber !== stepNumber);
    setSteps(newSteps);
  };

  return (
    <Dialog
      open={add_new_sensor_open_state}
      onClose={add_new_sensor_dialog_close}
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
        <Typography variant="h6" component="span">
          Add New Sensor
        </Typography>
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
          <Box
            sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
          >
            <TextField
              error={sensorSeriesErrStatus}
              helperText={sensorSeriesErrMsg}
              name="sensorSeries"
              label="Sensor Series"
              variant="outlined"
              value={sensorSeries}
              onChange={handleSeriesChange}
              fullWidth
              required
              sx={{ backgroundColor: "#F9F9F9" }}
            />
            <TextField
              error={sensorTypeErrStatus}
              helperText={sensorTypeErrMsg}
              name="sensorType"
              label="Sensor Type"
              variant="outlined"
              value={sensorType}
              onChange={handleTypeChange}
              fullWidth
              required
              sx={{ backgroundColor: "#F9F9F9" }}
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#333333" }}
            >
              Steps
            </Typography>
            {!stepErrStatus && (
              <Typography color="#EF3826">{stepErrMsg}</Typography>
            )}
            {steps.map((step, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  padding: 1,
                  border: "1px solid #D4D4D4",
                  borderRadius: "8px",
                  backgroundColor: "#F9F9F9",
                }}
              >
                <TextField
                  name="temperature"
                  label="Temperature"
                  variant="outlined"
                  value={step.temperature}
                  onChange={(e) => handleTemperatureChange(index, e)}
                  sx={{ flex: 1 }}
                />
                <TextField
                  name="hour"
                  label="HH"
                  variant="outlined"
                  value={step?.durationHours}
                  sx={{ width: 60 }}
                  onChange={(e) => handleTimeChange(index, e)}
                  inputProps={{ maxLength: 2 }}
                />
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                  :
                </Typography>
                <TextField
                  name="minute"
                  label="MM"
                  variant="outlined"
                  sx={{ width: 60 }}
                  value={step?.durationMinute}
                  onChange={(e) => handleTimeChange(index, e)}
                  inputProps={{ maxLength: 2 }}
                />
                <Iconify
                  icon="emojione-v1:cross-mark"
                  onClick={() => removeStep(step?.stepNumber)}
                />
              </Box>
            ))}
          </Box>

          <Button
            sx={{
              backgroundColor: "#4880FF",
              color: "#FFFFFF",
              "&:hover": {
                backgroundColor: "#5379d0",
              },
              boxShadow: 0,
            }}
            variant="contained"
            onClick={handleAddStep}
          >
            Add Step
          </Button>

          <Button
            sx={{
              backgroundColor: "#2C3E50",
              color: "#FFFFFF",
              "&:hover": {
                backgroundColor: "#1C2833",
              },
              boxShadow: 0,
            }}
            variant="contained"
            onClick={handleSubmit}
            disabled={activeAddSensorButton}
            endIcon={
              add_new_sensor_loading_state ? (
                <Iconify icon="mdi:timer-sand" />
              ) : null
            }
          >
            {add_new_sensor_loading_state ? "Adding..." : "Add Sensor"}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default AddSensorDialog;
