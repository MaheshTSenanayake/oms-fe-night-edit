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
    step_series,
    process_steps,
    all_ovens,
    stop_current_step,
    stop_current_step_loading_state,
    start_next_step_loading_id,
    end_process_loading_id,
    open_next_step_dialog,
  } = useMainContext();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  //Get oven list
  /* const getTemperature = (process) => {
    const currentStep = process_steps
      .filter((step) => step.ProcessProcessId === process.processId)
      .at(-1)?.stepNumber;

    const temperature = step_series.filter(
      (sensorStep) =>
        process.SensorSensorId === sensorStep.SensorSensorId &&
        sensorStep?.stepNumber === currentStep
    )[0]?.temperature;

    return temperature;
  };

 const getOvenName = (process) => {
    const currentTemperature = getTemperature(process);
    const ovenNumber = all_ovens.filter(
      (oven) => oven.temperature === currentTemperature
    )[0]?.ovenNumber;

    return ovenNumber;
  };

   const getOvenList = (process) => {
    const currentOven = getOvenName(process);

    const temperatureList = step_series
      ?.map((sensor) => {
        if (process.SensorSensorId === sensor.SensorSensorId) {
          return sensor.temperature;
        }
      })
      .filter((temp) => temp !== undefined);

    const ovenList = temperatureList.map((temperature) => {
      const ovenName = all_ovens.find(
        (oven) => oven.temperature === temperature
      );
      return ovenName;
    });

    const updatedOvenList = ovenList?.map((oven) => {
      if (oven?.ovenNumber === currentOven) {
        return {
          ...oven,
          status: "active",
        };
      } else {
        return {
          ...oven,
          status: "deactivate",
        };
      }
    });

    return updatedOvenList;
  }; */

  const getTemperature = (process) => {
    const currentStep = process_steps
      .filter((step) => step.ProcessProcessId === process.processId)
      .at(-1)?.stepNumber;

    const temperature = step_series.filter(
      (sensorStep) =>
        process.SensorSensorId === sensorStep.SensorSensorId &&
        sensorStep?.stepNumber === currentStep
    )[0]?.temperature;

    return temperature;
  };

  const getOvenName = (process) => {
    const currentTemperature = getTemperature(process);
    const ovenNumber = all_ovens.filter(
      (oven) => oven.temperature === currentTemperature
    )[0]?.ovenNumber;

    return ovenNumber;
  };

  const getOvenNumber = (process) => {
    const currentOven = getOvenName(process);
    return currentOven;
  };

  const calculateEndDateTime = (startDate, startTime, duration) => {
    // Create a Date object for the start date and time
    const startDateTime = new Date(`${startDate}T${startTime}`);

    // Parse the duration (in "HH:MM:SS" format)
    let hours, minutes, seconds;
    if (duration === undefined) {
      hours = 0;
      minutes = 0;
      seconds = 0;
    } else {
      [hours, minutes, seconds] = duration.split(":").map(Number);
    }

    // Add duration to the startDateTime
    startDateTime.setHours(startDateTime.getHours() + hours);
    startDateTime.setMinutes(startDateTime.getMinutes() + minutes);
    startDateTime.setSeconds(startDateTime.getSeconds() + seconds);

    // Format the end date and time
    const year = startDateTime.getFullYear();
    const month = String(startDateTime.getMonth() + 1).padStart(2, "0");
    const day = String(startDateTime.getDate()).padStart(2, "0");
    const endHour = String(startDateTime.getHours()).padStart(2, "0");
    const endMinute = String(startDateTime.getMinutes()).padStart(2, "0");
    const endSecond = String(startDateTime.getSeconds()).padStart(2, "0");

    const endDate = `${year}-${month}-${day}`;
    const endTime = `${endHour}:${endMinute}:${endSecond}`;

    return { endDate, endTime };
  };

  const getEndDateTime = (process, value) => {
    const currentStep = getCurrentStep(process);
    const currentStepDuration = step_series.find(
      (step) =>
        step.SensorSensorId === process.SensorSensorId &&
        currentStep?.stepNumber === step?.stepNumber
    )?.duration;

    const result = calculateEndDateTime(
      currentStep?.startDate,
      currentStep?.startTime,
      currentStepDuration
    );

    if (value === "time") {
      return result.endTime;
    } else {
      return result.endDate;
    }
  };

  //Get duration
  const getCurrentStep = (process) => {
    const currentStep = process_steps
      .filter((step) => step.ProcessProcessId === process.processId)
      .at(-1);

    return currentStep;
  };

  const calculateDuration = (startDate, startTime, endDate, endTime) => {
    // Create Date objects for start and end date-times
    const startDateTime = new Date(`${startDate}T${startTime}`);
    const endDateTime = new Date(`${endDate}T${endTime}`);

    // Calculate the difference in milliseconds
    const durationInMs = endDateTime - startDateTime;

    return durationInMs / 1000;
  };

  const getDuration = (process) => {
    if (process.status === "Complete") {
      return "00:00:00";
    } else {
      const now = new Date();
      const localNow = new Date(now.getTime());
      const nowTime = localNow.toTimeString().split(" ")[0];
      const completeNowDate = localNow.toISOString().split("T")[0];

      const currentStep = getCurrentStep(process);

      const durationInSecond = calculateDuration(
        currentStep?.startDate,
        currentStep?.startTime,
        completeNowDate,
        nowTime
      );

      const currentStepDuration = step_series.find(
        (step) =>
          step.SensorSensorId === process.SensorSensorId &&
          currentStep?.stepNumber === step?.stepNumber
      )?.duration;

      let currentStepDurationInSecond;
      if (currentStepDuration === undefined) {
        currentStepDurationInSecond = 0;
      } else {
        const [durationHours, durationMinutes, durationSeconds] =
          currentStepDuration.split(":").map(Number);
        currentStepDurationInSecond =
          durationHours * 3600 + durationMinutes * 60 + durationSeconds;
      }

      const remainTimeInSecond = currentStepDurationInSecond - durationInSecond;

      const hours = Math.floor(remainTimeInSecond / 3600)
        .toString()
        .padStart(2, "0");
      const minutes = Math.floor((remainTimeInSecond % 3600) / 60)
        .toString()
        .padStart(2, "0");
      const seconds = (remainTimeInSecond % 60).toString().padStart(2, "0");

      if (hours < 0 || minutes < 0 || seconds < 0) {
        return "00:00:00";
      } else {
        return `${hours}:${minutes}:${seconds}`;
      }
    }
  };

  //Check row warning
  const checkTimeWarning = (process) => {
    const duration = getDuration(process);

    const pendingSteps = process_steps.filter(
      (step) =>
        step.ProcessProcessId === process.processId && step.endDate === null
    );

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
    const numberOfSteps = step_series.filter(
      (steps) => steps.SensorSensorId === process.SensorSensorId
    ).length;
    const currentStepNumber = process_steps.filter(
      (steps) => steps.ProcessProcessId === process.processId
    ).length;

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
    end_process(process.processId);
  };

  const stopCurrentProcess = (process) => {
    const duration = getDuration(process);
    if (duration !== "00:00:00") {
      return;
    }
    stop_current_step(process.processId);
  };

  const startNextStep = (process) => {
    const nextStepData = {
      processId: process.processId,
      ovens: all_ovens,
    };
    open_next_step_dialog(nextStepData);
  };

  const actionButtonControl = (process) => {
    const currentStep = process_steps.find(
      (step) =>
        step.ProcessProcessId === process.processId && step.endTime === null
    );
    return !currentStep;
  };

  return (
    <TableContainer sx={{ maxHeight: 700, width: "98vw" }}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            {[
              "Work Order",
              "Timer",
              "Oven Name",
              "Temperature",
              "End Date",
              "End Time",
              "Status",
              "Action",
            ].map((header, index) => (
              <TableCell
                key={index}
                sx={{
                  color: "#202224",
                  fontWeight: "700",
                  fontSize: "18px",
                  backgroundColor: "#D5D5D5",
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
            all_process?.map((process, index) => (
              <TableRow
                sx={
                  checkTimeWarning(process)
                    ? { backgroundColor: "#ff391f" }
                    : {}
                }
                key={index}
              >
                {[
                  process.workOrder,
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
                    color={
                      process?.status === "Complete" ? "success" : "secondary"
                    }
                    variant="soft"
                  >
                    {process?.status}
                  </Label>,
                  <Box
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
                            {start_next_step_loading_id ===
                            process.processId ? (
                              <Iconify
                                width={25}
                                color="#ffffff"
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
                                {stop_current_step_loading_state ===
                                process.processId ? (
                                  <Iconify
                                    width={25}
                                    color="#ffffff"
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
                                      checkButtonAvailable(process)
                                        ? "#717171"
                                        : "#ffffff"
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
                                {end_process_loading_id ===
                                process.processId ? (
                                  <Iconify
                                    width={25}
                                    color="#ffffff"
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
                                      checkButtonAvailable(process)
                                        ? "#717171"
                                        : "#ffffff"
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
                ].map((cellValue, cellIndex) => (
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
                {/* <TableCell
                  sx={{
                    color: "#ffffff",
                    fontWeight: "bold",
                    fontSize: "1rem",
                  }}
                >
                  <Box
                    sx={{
                      flexDirection: "row",
                      display: "flex",
                      gap: 1,
                    }}
                  >
                    {getOvenList(process)?.map((oven, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: 30,
                          height: 30,
                          borderRadius: 1,
                          bgcolor:
                            oven.status === "active" ? "#ff391f" : "#ffffff",
                          color: "#000000",
                          alignItems: "center",
                          justifyContent: "center",
                          display: "flex",
                          flexDirection: "row",
                        }}
                      >
                        {oven?.ovenNumber}
                      </Box>
                    ))}
                  </Box>
                </TableCell> */}
                <TableCell
                  sx={{
                    color: "#000000",
                    fontWeight: "bold",
                    fontSize: "14px",
                  }}
                >
                  <Label
                    color={
                      process?.status === "Complete" ? "success" : "secondary"
                    }
                    variant="soft"
                  >
                    {process?.status}
                  </Label>
                </TableCell>
                <TableCell
                  sx={{
                    color: "#000000",
                  }}
                >
                  <Box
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
                            {start_next_step_loading_id ===
                            process.processId ? (
                              <Iconify
                                width={25}
                                color="#ffffff"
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
                                {stop_current_step_loading_state ===
                                process.processId ? (
                                  <Iconify
                                    width={25}
                                    color="#ffffff"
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
                                      checkButtonAvailable(process)
                                        ? "#717171"
                                        : "#ffffff"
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
                                {end_process_loading_id ===
                                process.processId ? (
                                  <Iconify
                                    width={25}
                                    color="#ffffff"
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
                                      checkButtonAvailable(process)
                                        ? "#717171"
                                        : "#ffffff"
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
                  </Box>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProcessTable;
