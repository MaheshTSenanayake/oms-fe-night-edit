import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";

import { useMainContext } from "../../context/hooks/use-main-context";
import { useAuthContext } from "../../auth/hooks/use-auth-context";

import Iconify from "../Iconify/iconify";

function SensorsTable() {
  const { all_sensors, view_sensor_dialog_open, delete_sensor_dialog_open } =
    useMainContext();

  useEffect(() => {}, [all_sensors]);

  const { user } = useAuthContext();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const countSteps = (sensorId) => {
    const steps = all_sensors.find((sensor) => sensorId === sensor.sensor_id)
      .Sensor_Steps.length;

    return steps;
  };

  const calculateCuringTime = (sensorId) => {
    const steps = all_sensors.find(
      (sensor) => sensorId === sensor.sensor_id,
    ).Sensor_Steps;

    let curingTimeInSeconds = 0;

    steps.forEach((step) => {
      const [hours, minutes, seconds] = step.duration.split(":").map(Number);
      curingTimeInSeconds += hours * 3600 + minutes * 60 + seconds;
    });

    const hours = Math.floor(curingTimeInSeconds / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((curingTimeInSeconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (curingTimeInSeconds % 60).toString().padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  };

  const columns = [
    "Temperature",
    "Sensor Type",
    "Curing Time",
    "Steps",
    "Action",
  ];

  return (
    <Paper
      sx={{
        width: "98vw",
        overflow: "hidden",
        boxShadow: 0,
        borderRadius: "14px",
        border: "0.6px solid #D5D5D5",
      }}
    >
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell
                  key={index}
                  sx={{
                    fontWeight: "bold",
                    fontSize: "1.25rem",
                    backgroundColor: "#F1F2F4",
                    color: "#202224",
                  }}
                >
                  {column}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {all_sensors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>No Data To Show</TableCell>
              </TableRow>
            ) : (
              all_sensors
                ?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((sensor, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9f9f9",
                      transition: "background-color 0.3s",
                      "&:hover": {
                        backgroundColor: "#e3f2fd", // Light blue hover effect
                      },
                    }}
                  >
                    <TableCell
                      sx={{
                        color: "#333",
                        fontWeight: "bold",
                        fontSize: "1rem", // Consistent font size
                      }}
                    >
                      {sensor.sensor_series}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#333",
                        fontWeight: "bold",
                        fontSize: "1rem",
                      }}
                    >
                      {sensor.sensor_type}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#333",
                        fontWeight: "bold",
                        fontSize: "1rem",
                      }}
                    >
                      {calculateCuringTime(sensor.sensor_id)}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#333",
                        fontWeight: "bold",
                        fontSize: "1rem",
                      }}
                    >
                      {countSteps(sensor.sensor_id)}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#333",
                        fontWeight: "bold",
                        fontSize: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <Iconify
                          width={25}
                          color="#3f51b5" // Updated icon color to match the header
                          icon="carbon:view-filled"
                          onClick={() => view_sensor_dialog_open(sensor)}
                          sx={{
                            cursor: "pointer",
                            transition: "transform 0.2s",
                            "&:hover": { transform: "scale(1.1)" },
                          }}
                        />
                        {user.role === "admin" && (
                          <Iconify
                            width={25}
                            color="#EF3826"
                            icon="material-symbols:delete"
                            onClick={() => delete_sensor_dialog_open(sensor)}
                            sx={{
                              cursor: "pointer",
                              transition: "transform 0.2s",
                              "&:hover": { transform: "scale(1.1)" },
                            }}
                          />
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={all_sensors.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}

export default SensorsTable;
