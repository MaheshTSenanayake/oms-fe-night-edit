import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";

function AddProcessDialog() {
  const {
    add_new_process_open_state,
    add_new_process_dialog_close,
    all_sensors,
    save_new_process,
    step_series,
    all_ovens,
    add_new_process_loading_state,
  } = useMainContext();

  const initialFormData = {
    work_order: "",
    sensor_id: "",
    machine_number: "",
  };

  const initialCuringTimeData = {
    sensor_series: "",
    sensor_type: "",
    oven_name: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [curingTimeData, setCuringTimeData] = useState(initialCuringTimeData);
  const [numberOfSteps, setNumberOfSteps] = useState("");
  const [curingTime, setCuringTime] = useState("");
  const [seriesErrStatus, setSeriesErrStatus] = useState(false);
  const [seriesErrMsg, setSeriesErrMsg] = useState("");
  const [typeErrStatus, setTypeErrStatus] = useState(false);
  const [typeErrMsg, setTypeErrMsg] = useState("");
  const [combinationErrStatus, setCombinationErrStatus] = useState(false);
  const [combinationErrMsg, setCombinationErrMsg] = useState("");
  const [workOrderErrStatus, setWorkOrderErrStatus] = useState(false);
  const [workOrderErrMsg, setWorkOrderErrMsg] = useState("");
  const [ovenNumberErrStatus, setOvenNumberErrStatus] = useState(false);
  const [ovenNumberErrMsg, setOvenNumberErrMsg] = useState("");
  const [machineNumberErrStatus, setMachineNumberErrStatus] = useState(false);
  const [machineNumberErrMsg, setMachineNumberErrMsg] = useState("");
  const [machineNumberList, setMachineNumberList] = useState([
    "B1",
    "B2",
    "B3",
    "T1",
    "T2",
    "Manual",
  ]);
  const [runCoolingStep, setRunCoolingStep] = useState(false);

  const uniqueSensorSeries = Array.from(
    new Set(all_sensors.map((sensor) => sensor.sensor_series)),
  );

  const uniqueSensorTypes = Array.from(
    new Set(all_sensors.map((sensor) => sensor.sensor_type)),
  );

  const handleCuringTime = (e) => {
    setOvenNumberErrMsg("");
    setOvenNumberErrStatus(false);
    const { name, value } = e.target;
    setCuringTimeData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (
      curingTimeData.sensor_series !== "" &&
      curingTimeData.sensor_type !== ""
    ) {
      setCombinationErrMsg("");
      setCombinationErrStatus(false);
      calculateSteps();
      calculateCuringTime();

      setSeriesErrStatus(false);
      setSeriesErrMsg("");
      setTypeErrStatus(false);
      setTypeErrMsg("");
    } else {
      if (
        curingTimeData.sensor_series === "" &&
        curingTimeData.sensor_type !== ""
      ) {
        setSeriesErrStatus(true);
        setSeriesErrMsg("Add sensor series");
      } else {
        setSeriesErrStatus(false);
        setSeriesErrMsg("");
      }

      if (
        curingTimeData.sensor_series !== "" &&
        curingTimeData.sensor_type === ""
      ) {
        setTypeErrStatus(true);
        setTypeErrMsg("Add sensor type");
      } else {
        setTypeErrStatus(false);
        setTypeErrMsg("");
      }
    }
  }, [curingTimeData]);

  const handleChange = (e) => {
    setWorkOrderErrStatus(false);
    setWorkOrderErrMsg("");
    setMachineNumberErrStatus(false);
    setMachineNumberErrMsg("");
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const reset = () => {
    setFormData(initialFormData);
    setCuringTimeData(initialCuringTimeData);
  };

  const calculateSteps = () => {
    const selected_sensor = all_sensors.find(
      (sensor) =>
        sensor.sensor_series === curingTimeData.sensor_series &&
        sensor.sensor_type === curingTimeData.sensor_type,
    )?.sensor_id;

    if (selected_sensor === undefined) {
      setCombinationErrMsg("Invalid combination");
      setCombinationErrStatus(true);
      setNumberOfSteps("");
    } else {
      const steps = all_sensors.find(
        (sensor) => sensor.sensor_id === selected_sensor,
      ).Sensor_Steps.length;
      setNumberOfSteps(steps);
    }
  };

  const calculateCuringTime = () => {
    const selected_sensor = all_sensors.find(
      (sensor) =>
        sensor.sensor_series === curingTimeData.sensor_series &&
        sensor.sensor_type === curingTimeData.sensor_type,
    )?.sensor_id;
    if (selected_sensor !== undefined) {
      const steps = all_sensors.find(
        (sensor) => sensor.sensor_id === selected_sensor,
      ).Sensor_Steps;
      const temperature = steps[0]?.temperature;
      setFormData((prevState) => ({
        ...prevState,
        sensor_id: selected_sensor,
        temperature: temperature,
      }));

      let curingTimeInSeconds = 0;

      steps.forEach((step) => {
        if (step.duration) {
          // Check if duration is defined
          const [hours, minutes, seconds] = step.duration
            .split(":")
            .map(Number);
          curingTimeInSeconds += hours * 3600 + minutes * 60 + seconds;
        } else {
          console.warn(
            `Skipping step with missing duration: ${JSON.stringify(step)}`,
          );
        }
      });

      const hours = Math.floor(curingTimeInSeconds / 3600)
        .toString()
        .padStart(2, "0");
      const minutes = Math.floor((curingTimeInSeconds % 3600) / 60)
        .toString()
        .padStart(2, "0");
      const seconds = (curingTimeInSeconds % 60).toString().padStart(2, "0");

      setCuringTime(`${hours}:${minutes}:${seconds}`);
      setFormData((prevState) => ({
        ...prevState,
        curingTime: `${hours}:${minutes}:${seconds}`,
      }));
    } else {
      setCuringTime("");
    }
  };

  const handleSubmit = () => {
    if (formData?.work_order === "") {
      setWorkOrderErrStatus(true);
      setWorkOrderErrMsg("Add work order");
      return;
    }
    if (formData?.machine_number === "") {
      setMachineNumberErrStatus(true);
      setMachineNumberErrMsg("Add machine number");
      return;
    }
    if (curingTimeData.oven_name === "") {
      setOvenNumberErrStatus(true);
      setOvenNumberErrMsg("Select Oven");
      return;
    }
    const dataToSubmit = {
      ...formData,
      selectedSteps: runCoolingStep,
      oven_name: curingTimeData.oven_name,
    };

    save_new_process(dataToSubmit);
    reset();
  };

  return (
    <Dialog
      open={add_new_process_open_state}
      onClose={add_new_process_dialog_close}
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
          Add New Process
        </Typography>
      </DialogTitle>
      <DialogContent
        sx={{
          bgcolor: "#ffffff",
          padding: 3,
          borderRadius: "30px",
          marginTop: 5,
        }}
      >
        <Box sx={{ flexDirection: "column" }}>
          <Typography
            variant="subtitle1"
            color="#333333"
            fontWeight="bold"
            gutterBottom
          >
            Process Information
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pb: 2 }}>
            <TextField
              name="work_order"
              label="Work Order"
              variant="outlined"
              fullWidth
              value={formData.work_order}
              onChange={handleChange}
              error={workOrderErrStatus}
              helperText={workOrderErrMsg}
            />
          </Box>

          <Typography
            variant="subtitle1"
            color="#333333"
            fontWeight="bold"
            gutterBottom
            marginTop={2}
          >
            Sensor Details
          </Typography>
          <Box sx={{ display: "flex", gap: 2, pb: 2 }}>
            <TextField
              name="sensor_series"
              select
              label="Temperature"
              variant="outlined"
              fullWidth
              value={curingTimeData.sensor_series}
              onChange={handleCuringTime}
              error={seriesErrStatus}
              helperText={seriesErrMsg}
            >
              {uniqueSensorSeries.map((series, index) => (
                <MenuItem key={index} value={series}>
                  {series}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              name="sensor_type"
              select
              label="Time"
              variant="outlined"
              fullWidth
              value={curingTimeData.sensor_type}
              onChange={handleCuringTime}
              error={typeErrStatus}
              helperText={typeErrMsg}
            >
              {uniqueSensorTypes.map((type, index) => (
                <MenuItem key={index} value={type}>
                  {type}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              name="oven_name"
              select
              label="Oven Number"
              variant="outlined"
              fullWidth
              value={curingTimeData.oven_name}
              onChange={handleCuringTime}
              error={ovenNumberErrStatus}
              helperText={ovenNumberErrMsg}
            >
              {all_ovens.map((oven, index) => (
                <MenuItem key={index} value={oven.oven_name}>
                  {oven.oven_name}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ display: "flex", gap: 2, pb: 2 }}>
            <TextField
              name="curingTime"
              label="Curing Time"
              variant="outlined"
              fullWidth
              value={curingTime}
              helperText={combinationErrMsg}
              error={combinationErrStatus}
              disabled
            />
            <TextField
              name="steps"
              label="Number Of Steps"
              variant="outlined"
              fullWidth
              value={numberOfSteps}
              helperText={combinationErrMsg}
              error={combinationErrStatus}
              disabled
            />
          </Box>

          <Typography
            variant="subtitle1"
            color="#333333"
            fontWeight="bold"
            gutterBottom
            marginTop={2}
          >
            Machine Details
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pb: 2 }}>
            <TextField
              name="machine_number"
              select
              label="Machine Number"
              variant="outlined"
              fullWidth
              value={formData.machine_number}
              onChange={handleChange}
              error={machineNumberErrStatus}
              helperText={machineNumberErrMsg}
            >
              {machineNumberList.map((machine, index) => (
                <MenuItem key={index} value={machine}>
                  {machine}
                </MenuItem>
              ))}
            </TextField>

            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={runCoolingStep}
                    onChange={(e) => setRunCoolingStep(e.target.checked)}
                  />
                }
                label="Add cooling step"
              />
            </FormGroup>
          </Box>

          <Box sx={{ pt: 2, textAlign: "right" }}>
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                backgroundColor: "#4880FF",
                boxShadow: 0,
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#5379d0",
                  boxShadow: 0,
                },
              }}
            >
              {add_new_process_loading_state ? "Starting..." : "Start Process"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default AddProcessDialog;
