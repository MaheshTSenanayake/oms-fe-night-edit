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

import { useAuthContext } from "../../auth/hooks/use-auth-context";
import { useMainContext } from "../../context/hooks/use-main-context";

import Iconify from "../Iconify/iconify";

function ViewSensor() {
  const {
    edit_sensor_detail,
    step_series,
    view_sensor_open_state,
    view_sensor_dialog_close,
    selected_sensor,
    remove_sensor_step,
    busy_sensors,
    sensor_in_progress,
    remove_step_loading_id,
    edit_sensor_detail_loading,
  } = useMainContext();
  const { user } = useAuthContext();

  const [sensor, setSensor] = useState({});
  const [sensorSteps, setSensorSteps] = useState([]);
  const [stepErrMsg, setStepErrMsg] = useState("");
  const [stepErrStatus, setStepErrStatus] = useState(false);
  const [updateButtonState, setUpdateButtonState] = useState(false);
  const [sensorSeriesErrStatus, setSensorSeriesErrStatus] = useState(false);
  const [sensorTypeErrStatus, setSensorTypeErrStatus] = useState(false);
  const [sensorSeriesErrMsg, setSensorSeriesErrMsg] = useState("");
  const [sensorTypeErrMsg, setSensorTypeErrMsg] = useState("");
  const [sensorCannotUpdate, setSensorCannotUpdate] = useState(false);

  useEffect(() => {
    if (sensor.sensor_series === "") {
      setSensorSeriesErrMsg("Enter sensor series");
      setSensorSeriesErrStatus(true);
      setUpdateButtonState(true);
    } else {
      setSensorSeriesErrMsg("");
      setSensorSeriesErrStatus(false);
    }
    if (sensor.sensor_type === "") {
      setSensorTypeErrMsg("Enter sensor type");
      setUpdateButtonState(true);
      setSensorTypeErrStatus(true);
    } else {
      setSensorTypeErrMsg("");
      setSensorTypeErrStatus(false);
    }
    if (sensor.sensor_series !== "" && sensor.sensor_type !== "") {
      setUpdateButtonState(false);
    }
  }, [sensor, edit_sensor_detail_loading]);

  useEffect(() => {
    if (Object.keys(selected_sensor).length === 0) return;
    setSensor({
      sensor_series: selected_sensor.sensor_series || "",
      sensor_type: selected_sensor.sensor_type || "",
    });

    const steps = selected_sensor.Sensor_Steps.map((step) => {
      const [hours, minutes] = step.duration.split(":").map(Number);
      return {
        hours: hours,
        minutes: minutes,
        stepNumber: step?.step_number,
        sensor_step_id: step.sensor_step_id,
        temperature: step.temperature,
        sensor_id: step.sensor_id,
        newStep: false,
      };
    });

    setSensorSteps(steps || []);
  }, [selected_sensor, step_series]);

  useEffect(() => {
    const errorSteps = sensorSteps.filter(
      (step) =>
        isNaN(step.temperature) ||
        step.temperature === "" ||
        ((step.hours === "" || isNaN(step.hours)) &&
          (isNaN(step.minute) || step.minute === "")),
    );

    if (errorSteps.length === 0) {
      setStepErrMsg("");
      setStepErrStatus(false);
      setUpdateButtonState(false);
    } else {
      setStepErrMsg("Complete step data");
      setStepErrStatus(true);
      setUpdateButtonState(true);
    }
  }, [sensorSteps]);

  useEffect(() => {
    if (busy_sensors.includes(selected_sensor.sensor_id)) {
      setSensorCannotUpdate(true);
    } else {
      setSensorCannotUpdate(false);
    }
  }, [busy_sensors, selected_sensor]);

  const handleSeriesChange = (e) => {
    setSensor((prevSensor) => ({
      ...prevSensor,
      sensor_series: e.target.value,
    }));
  };

  const handleTypeChange = (e) => {
    setSensor((prevSensor) => ({
      ...prevSensor,
      sensor_type: e.target.value,
    }));
  };

  const handleTemperatureChange = (stepId, e) => {
    setSensorSteps((prevSteps) =>
      prevSteps.map((step) => {
        if (step.sensor_step_id === stepId) {
          return { ...step, temperature: parseInt(e.target.value) };
        }
        return step;
      }),
    );
  };

  const handleHourChange = (stepId, e) => {
    setSensorSteps((prevSteps) =>
      prevSteps.map((step) => {
        if (step.sensor_step_id === stepId) {
          return { ...step, hours: parseInt(e.target.value) };
        }
        return step;
      }),
    );
  };

  const handleMinuteChange = (stepId, e) => {
    setSensorSteps((prevSteps) =>
      prevSteps.map((step) => {
        if (step.sensor_step_id === stepId) {
          return { ...step, minutes: parseInt(e.target.value) };
        }
        return step;
      }),
    );
  };

  const handleSubmit = () => {
    if (sensorCannotUpdate) {
      sensor_in_progress();
      return;
    }
    const sensor_steps = sensorSteps.map((step) => ({
      sensor_id: selected_sensor.sensor_id,
      duration: `${step?.hours || "00"}:${step?.minutes || "00"}`,
      stepNumber: step?.step_number,
      sensor_step_id: step.sensor_step_id,
      temperature: step.temperature,
      newStep: step.newStep,
    }));
    const sensorData = {
      sensor_id: selected_sensor.sensor_id,
      sensor_series: sensor.sensor_series,
      sensor_type: sensor.sensor_type,
      sensor_steps: sensor_steps,
    };

    edit_sensor_detail(sensorData);
  };

  const handleAddStep = () => {
    setSensorSteps((prevSteps) => [
      ...prevSteps,
      {
        sensor_id: selected_sensor.sensor_id,
        stepNumber: sensorSteps.length + 1,
        temperature: "",
        hours: "00",
        minutes: "00",
        newStep: true,
      },
    ]);
  };

  const removeStep = (selectedStep) => {
    if (sensorCannotUpdate) {
      sensor_in_progress();
      return;
    }
    if (selectedStep.sensor_step_id === undefined) {
      const newSteps = sensorSteps.filter(
        (step) => step?.stepNumber !== selectedStep?.stepNumber,
      );
      setSensorSteps(newSteps);
    } else {
      remove_sensor_step(selectedStep.sensor_step_id);
    }
  };

  return (
    <Dialog
      open={view_sensor_open_state}
      onClose={view_sensor_dialog_close}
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
        <Typography variant="h6" fontWeight="bold">
          View Sensor
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", padding: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
              paddingBottom: 2,
            }}
          >
            <TextField
              name="sensorSeries"
              label="Sensor Series"
              variant="outlined"
              value={sensor.sensor_series || ""}
              onChange={handleSeriesChange}
              fullWidth
              error={sensorSeriesErrStatus}
              helperText={sensorSeriesErrMsg}
              disabled={user?.role !== "admin"}
            />
            <TextField
              name="sensorType"
              label="Sensor Type"
              variant="outlined"
              value={sensor.sensor_type || ""}
              onChange={handleTypeChange}
              fullWidth
              error={sensorTypeErrStatus}
              helperText={sensorTypeErrMsg}
              disabled={user?.role !== "admin"}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              paddingBottom: 2,
              gap: 1,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#2C3E50" }}
            >
              Steps
            </Typography>
            {stepErrStatus && (
              <Typography color="error">{stepErrMsg}</Typography>
            )}
            {sensorSteps.map((step, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                  paddingBottom: 2,
                  alignItems: "center",
                }}
              >
                <TextField
                  name="temperature"
                  label="Temperature"
                  variant="outlined"
                  value={step.temperature || ""}
                  disabled={user?.role !== "admin"}
                  onChange={(e) =>
                    handleTemperatureChange(step.sensor_step_id, e)
                  }
                  sx={{ flex: 1 }} // Makes it responsive
                />
                <TextField
                  name="hour"
                  label="HH"
                  variant="outlined"
                  value={step.hours || ""}
                  disabled={user?.role !== "admin"}
                  onChange={(e) => handleHourChange(step.sensor_step_id, e)}
                  inputProps={{ maxLength: 2 }}
                  sx={{ width: 60 }}
                />
                <Typography
                  variant="h6"
                  sx={{ marginX: 1, fontWeight: "bold" }}
                >
                  :
                </Typography>
                <TextField
                  name="minute"
                  label="MM"
                  variant="outlined"
                  value={step.minutes || ""}
                  disabled={user?.role !== "admin"}
                  onChange={(e) => handleMinuteChange(step.sensor_step_id, e)}
                  inputProps={{ maxLength: 2 }}
                  sx={{ width: 60 }}
                />
                {user?.role === "admin" && (
                  <div>
                    {remove_step_loading_id === step.sensor_step_id &&
                    !step.newStep ? (
                      <Iconify
                        width={25}
                        color="#000000"
                        icon="eos-icons:bubble-loading"
                        sx={{
                          cursor: "pointer",
                          transition: "transform 0.2s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      />
                    ) : (
                      <Iconify
                        icon="emojione-v1:cross-mark"
                        onClick={() => removeStep(step)}
                        sx={{
                          cursor: "pointer",
                          transition: "transform 0.2s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      />
                    )}
                  </div>
                )}
              </Box>
            ))}
          </Box>

          {user?.role === "admin" && (
            <div>
              <Box sx={{ paddingTop: 2 }}>
                <Button
                  sx={{
                    backgroundColor: "#4880FF",
                    color: "#FFFFFF",
                    "&:hover": {
                      backgroundColor: "#0f4fe0",
                    },
                    boxShadow: 0,
                    width: "100%",
                  }}
                  variant="contained"
                  onClick={handleAddStep}
                >
                  Add Step
                </Button>
              </Box>
              <Box sx={{ paddingTop: 2 }}>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#2C3E50",
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "#5379d0",
                    },
                    boxShadow: 0,
                    width: "100%", // Full width button
                  }}
                  onClick={handleSubmit}
                  disabled={updateButtonState}
                >
                  {edit_sensor_detail_loading ? "Updating..." : "Update"}
                </Button>
              </Box>
            </div>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default ViewSensor;
