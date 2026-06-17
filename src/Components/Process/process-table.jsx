import { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";

import Label from "../Lable/Lable";
import Iconify from "../Iconify/iconify";

function ProcessTable() {
  const {
    all_process,
    end_process,
    open_view_process,
    all_ovens,
    stop_current_step,
    stop_current_step_loading_state,
    start_next_step_loading_id,
    end_process_loading_id,
    open_next_step_dialog,
    all_sensors,
  } = useMainContext();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const getTemperature = (process) => {
    const currentStep = process.Process_Steps?.at(-1).temperature;

    return currentStep;
  };

  const getOvenNumber = (process) => {
    const currentStep = process.Process_Steps?.at(-1)?.oven_name;
    return currentStep;
  };

  const calculateEndDateTime = (start_time, duration) => {
    const [hours, minutes, seconds] = duration
      ? duration.split(":").map(Number)
      : [0, 0, 0];

    const end = new Date(start_time);
    end.setTime(end.getTime() + (hours * 3600 + minutes * 60 + seconds) * 1000);

    const endDate = end.toISOString().split("T")[0];
    const endTime = end.toTimeString().split(" ")[0];

    return { endDate, endTime };
  };

  const getEndDateTime = (process, value) => {
    const currentStep = getCurrentStep(process);
    const coolingStepEnable = JSON.parse(process.selected_steps);
    if (currentStep.step_number === 2 && coolingStepEnable) {
      const result = calculateEndDateTime(currentStep?.start_time, "00:30:00");

      if (value === "time") {
        return result.endTime;
      } else {
        return result.endDate;
      }
    }
    const currentSensor = all_sensors.find(
      (sensor) => sensor.sensor_id === process.sensor_id,
    );
    if (!currentSensor) return value === "time" ? "00:00:00" : "----";
    const currentStepDuration = currentSensor.Sensor_Steps.find(
      (step) => step.step_number === process.Process_Steps?.at(-1).step_number,
    ).duration;

    const result = calculateEndDateTime(
      currentStep?.start_time,
      currentStepDuration,
    );

    if (value === "time") {
      return result.endTime;
    } else {
      return result.endDate;
    }
  };

  //Get duration
  const getCurrentStep = (process) => {
    const currentStep = process.Process_Steps?.at(-1);

    return currentStep;
  };

  const calculateDuration = (start_time, end_time) => {
    const durationInMs = new Date(end_time) - new Date(start_time);
    return durationInMs / 1000; // returns seconds
  };

  const calculateDelay = (start_time, end_time, currentStepDurationInMs) => {
    try {
      const start = new Date(start_time);
      const end = new Date(end_time);

      if (isNaN(start) || isNaN(end)) throw new Error("Invalid date");

      const durationInMs = end.getTime() - start.getTime();
      return Math.round((durationInMs - currentStepDurationInMs) / 1000);
    } catch (error) {
      console.error("Error in calculateDelay:", error.message);
      return 0;
    }
  };

  const calculateCuringTime = (process) => {
    try {
      const start = new Date(process.Process_Steps?.at(-1).start_time);
      const end = new Date();

      if (isNaN(start) || isNaN(end)) throw new Error("Invalid date");

      const totalSeconds = Math.round((end.getTime() - start.getTime()) / 1000);

      const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
        2,
        "0",
      );
      const seconds = String(totalSeconds % 60).padStart(2, "0");

      return `${hours}:${minutes}:${seconds}`;
    } catch (error) {
      console.error("Error in curing time calculation:", error.message);
      return "00:00:00";
    }
  };

  const getDelay = (process) => {
    try {
      const now = new Date();
      const coolingStepEnable = JSON.parse(process.selected_steps);

      const completeNowDate = now.toISOString();

      const currentStep = getCurrentStep(process);
      if (currentStep.step_number === 2 && coolingStepEnable) {
        const [hours, minutes, seconds] = "00:30:00".split(":").map(Number);

        const currentStepDurationInMs =
          (hours * 3600 + minutes * 60 + seconds) * 1000;

        if (!currentStep || !currentStep.start_time) {
          throw new Error("Missing or invalid step information");
        }

        const durationInSecond = calculateDelay(
          currentStep.start_time,
          completeNowDate,
          currentStepDurationInMs,
        );

        return durationInSecond;
      }

      const currentSensor = all_sensors.find(
        (sensor) => sensor.sensor_id === process.sensor_id,
      );
      if (!currentSensor) return 0;
      const currentStepDuration = currentSensor.Sensor_Steps.find(
        (step) =>
          step.step_number === process.Process_Steps?.at(-1).step_number,
      ).duration;
      const [hours, minutes, seconds] = currentStepDuration
        .split(":")
        .map(Number);

      const currentStepDurationInMs =
        (hours * 3600 + minutes * 60 + seconds) * 1000;

      if (!currentStep || !currentStep.start_time) {
        throw new Error("Missing or invalid step information");
      }

      const durationInSecond = calculateDelay(
        currentStep.start_time,
        completeNowDate,
        currentStepDurationInMs,
      );

      return durationInSecond;
    } catch (error) {
      console.error("Error in getDelay:", error.message);
      return 0;
    }
  };

  const getDuration = (process) => {
    if (process.status === "Complete") {
      return "00:00:00";
    } else {
      const now = new Date();
      const formatted = now.toISOString();

      const currentStep = getCurrentStep(process);

      const durationInSecond = calculateDuration(
        currentStep?.start_time,
        formatted,
      );

      const coolingStepEnable = JSON.parse(process.selected_steps);
      if (currentStep.step_number === 2 && coolingStepEnable) {
        let currentStepDurationInSecond;
        const [durationHours, durationMinutes, durationSeconds] = "00:30:00"
          .split(":")
          .map(Number);
        currentStepDurationInSecond =
          durationHours * 3600 + durationMinutes * 60 + durationSeconds;

        const remainTimeInSecond = Math.floor(
          currentStepDurationInSecond - durationInSecond,
        );

        const hours = Math.floor(remainTimeInSecond / 3600)
          .toString()
          .padStart(2, "0");
        const minutes = Math.floor((remainTimeInSecond % 3600) / 60)
          .toString()
          .padStart(2, "0");
        const seconds = Math.floor(remainTimeInSecond % 60)
          .toString()
          .padStart(2, "0");

        if (hours < 0 || minutes < 0 || seconds < 0) {
          return "00:00:00";
        } else {
          return `${hours}:${minutes}:${seconds}`;
        }
      }

      const currentSensor = all_sensors.find(
        (sensor) => sensor.sensor_id === process.sensor_id,
      );

      if (!currentSensor) return "00:00:00";

      const currentStepDuration = currentSensor.Sensor_Steps.find(
        (step) =>
          step.step_number === process.Process_Steps?.at(-1).step_number,
      ).duration;

      let currentStepDurationInSecond;
      if (currentStepDuration === undefined) {
        currentStepDurationInSecond = 0;
      } else {
        const [durationHours, durationMinutes, durationSeconds] =
          currentStepDuration.split(":").map(Number);
        currentStepDurationInSecond =
          durationHours * 3600 + durationMinutes * 60 + durationSeconds;
      }

      const remainTimeInSecond = Math.floor(
        currentStepDurationInSecond - durationInSecond,
      );

      const hours = Math.floor(remainTimeInSecond / 3600)
        .toString()
        .padStart(2, "0");
      const minutes = Math.floor((remainTimeInSecond % 3600) / 60)
        .toString()
        .padStart(2, "0");
      const seconds = Math.floor(remainTimeInSecond % 60)
        .toString()
        .padStart(2, "0");

      if (hours < 0 || minutes < 0 || seconds < 0) {
        return "00:00:00";
      } else {
        return `${hours}:${minutes}:${seconds}`;
      }
    }
  };

  //Check row warning
  const checkTimeWarning = (process) => {
    if (!all_sensors || all_sensors.length === 0) return false;

    const sensor = all_sensors.find(
      (sensor) => sensor.sensor_id === process.sensor_id,
    );
    if (!sensor) return false;

    const duration = getDuration(process);
    const pendingSteps = sensor.Sensor_Steps;

    const currentProcessStep = process.Process_Steps.at(-1);
    if (currentProcessStep.end_time) return false;

    if (
      duration === "00:00:00" &&
      process.status !== "Complete" &&
      pendingSteps.length !== 0
    ) {
      return true;
    } else {
      return false;
    }
  };

  const checkButtonAvailable = (process) => {
    const duration = getDuration(process);
    if (duration === "00:00:00") {
      return false;
    } else {
      return true;
    }
  };

  const isEndProcess = (process) => {
    const numberOfSteps = all_sensors.find(
      (sensor) => process.sensor_id === sensor.sensor_id,
    ).Sensor_Steps.length;
    const currentStepNumber = process.Process_Steps?.at(-1).step_number;
    const coolingStepEnable = JSON.parse(process.selected_steps);

    if (coolingStepEnable) {
      if (currentStepNumber === 2) {
        return false;
      } else {
        return coolingStepEnable;
      }
    }

    if (numberOfSteps === currentStepNumber) {
      return false;
    } else {
      return true;
    }
  };

  const handleEndProcess = (process) => {
    const duration = getDuration(process);
    if (duration !== "00:00:00") {
      return;
    }
    const delay = getDelay(process);
    const curingTime = calculateCuringTime(process);
    const currentProcessData = {
      processId: process.process_id,
      delay: delay,
      curingTime: curingTime,
    };
    end_process(currentProcessData);
  };

  const stopCurrentProcess = (process) => {
    const duration = getDuration(process);
    if (duration !== "00:00:00") {
      return;
    }
    const currentStep = getCurrentStep(process);
    const delay = getDelay(process);
    const curingTime = calculateCuringTime(process);
    const currentProcessData = {
      stepId: currentStep.process_step_id,
      delay: delay,
      curingTime: curingTime,
    };
    stop_current_step(currentProcessData);
  };

  const startNextStep = (process) => {
    const currentStep = getCurrentStep(process);
    const nextStep = all_sensors.find(
      (sensor) => sensor.sensor_id === process.sensor_id,
    ).Sensor_Steps[currentStep.step_number];

    const coolingStepEnable = JSON.parse(process.selected_steps);

    if (coolingStepEnable) {
      const nextStepData = {
        processId: process.process_id,
        ovens: [{ oven_name: "Room Temperature" }],
        temperature: 25,
      };
      open_next_step_dialog(nextStepData);
    } else {
      const nextStepData = {
        processId: process.process_id,
        ovens: all_ovens,
        temperature: nextStep?.temperature,
      };
      open_next_step_dialog(nextStepData);
    }
  };

  const actionButtonControl = (process) => {
    const currentStep = process.Process_Steps?.at(-1);

    if (currentStep.end_time) {
      return currentStep;
    } else {
      return !currentStep;
    }
  };

  //Helper time function
  const timeToSeconds = (timeString) => {
    if (!timeString) return Infinity; // safety
    const [h, m, s] = timeString.split(":").map(Number);
    return h * 3600 + m * 60 + s;
  };

  const column = [
    "Work Order",
    "Machine Number",
    "Timer",
    "Oven Number",
    "Temperature",
    "End Date",
    "End Time",
    "Status",
    "Action",
  ];

  const createRow = (process) => {
    return [
      process.work_order,
      process.machine_number,
      getDuration(process),
      getOvenNumber(process),
      `${getTemperature(process)} °C`,
      process.status === "Pending" ? (
        <Typography fontSize="16px" fontWeight="bold">
          <strong>{getEndDateTime(process, "date")}</strong>
        </Typography>
      ) : (
        <Typography fontSize="16px" fontWeight="bold">
          {process.endDate}
        </Typography>
      ),
      process.status === "Pending" ? (
        <Typography fontSize="16px" fontWeight="bold">
          <strong>{getEndDateTime(process, "time")}</strong>
        </Typography>
      ) : (
        <Typography fontSize="16px" fontWeight="bold">
          {process.endTime}
        </Typography>
      ),
      <Label
        key="label1"
        color={process?.status === "Complete" ? "success" : "secondary"}
        variant="soft"
      >
        {process?.status}
      </Label>,
      <Box
        key="box1"
        sx={{
          flexDirection: "row",
          display: "flex",
          gap: 3,
        }}
      >
        <Iconify
          width={25}
          color="#0da100"
          icon="carbon:view-filled"
          onClick={() => open_view_process(process)}
          sx={{
            cursor: "pointer",
            transition: "transform 0.2s",
            "&:hover": { transform: "scale(1.1)" },
          }}
        />
        {process.status === "Pending" && (
          <div>
            {actionButtonControl(process) ? (
              <div>
                {start_next_step_loading_id === process.process_id ? (
                  <Iconify
                    width={25}
                    color="#0da100"
                    icon="eos-icons:bubble-loading"
                    sx={{
                      cursor: "pointer",
                      transition: "transform 0.2s",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                  />
                ) : (
                  <Iconify
                    width={25}
                    color="#4e82f3"
                    icon="subway:next"
                    onClick={() => startNextStep(process)}
                    sx={{
                      cursor: "pointer",
                      transition: "transform 0.2s",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                  />
                )}
              </div>
            ) : (
              <div>
                {isEndProcess(process) ? (
                  <div>
                    {stop_current_step_loading_state === process.process_id ? (
                      <Iconify
                        width={25}
                        color="#0da100"
                        icon="eos-icons:bubble-loading"
                        sx={{
                          cursor: "pointer",
                          transition: "transform 0.2s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      />
                    ) : (
                      <Iconify
                        width={25}
                        color={
                          checkButtonAvailable(process) ? "#717171" : "#ffffff"
                        }
                        icon="icomoon-free:cross"
                        onClick={() => stopCurrentProcess(process)}
                        sx={{
                          cursor: "pointer",
                          transition: "transform 0.2s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      />
                    )}
                  </div>
                ) : (
                  <div>
                    {end_process_loading_id === process.process_id ? (
                      <Iconify
                        width={25}
                        color="#0da100"
                        icon="eos-icons:bubble-loading"
                        sx={{
                          cursor: "pointer",
                          transition: "transform 0.2s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      />
                    ) : (
                      <Iconify
                        width={25}
                        color={
                          checkButtonAvailable(process) ? "#717171" : "#ffffff"
                        }
                        icon="emojione-monotone:end-arrow"
                        onClick={() => handleEndProcess(process)}
                        sx={{
                          cursor: "pointer",
                          transition: "transform 0.2s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Box>,
    ];
  };

  return (
    <div>
      <TableContainer sx={{ maxHeight: "85vh", width: "98vw" }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {column.map((header, index) => (
                <TableCell
                  key={index}
                  sx={{
                    color: "#202224",
                    fontWeight: "700",
                    fontSize: "18px",
                    backgroundColor: "#F1F2F4",
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {all_process.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8}>No Data To Show</TableCell>
              </TableRow>
            ) : (
              all_process
                ?.slice()
                .sort((a, b) => {
                  const timeA = timeToSeconds(getDuration(a));
                  const timeB = timeToSeconds(getDuration(b));
                  return timeA - timeB;
                })
                .map((process, index) => (
                  <TableRow
                    sx={
                      checkTimeWarning(process)
                        ? { backgroundColor: "#ff391f" }
                        : {}
                    }
                    key={index}
                  >
                    {createRow(process).map((cellValue, cellIndex) => (
                      <TableCell
                        key={cellIndex}
                        sx={{
                          color: "#000000",
                          fontWeight: "bold",
                          fontSize: "16px",
                        }}
                      >
                        {cellValue}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default ProcessTable;
