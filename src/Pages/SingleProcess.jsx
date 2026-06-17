"use client";
import { useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

export default function SingleProcess() {
  const [workOrder, setWorkOrder] = useState("");
  const [processData, setProcessData] = useState(null);
  const [error, setError] = useState("");

  // `https://oms-backend-4jgx.onrender.com/api/process/search/by-workorder?workOrder=${workOrder}`,
  // `http://localhost:8080/api/process/search/by-workorder?workOrder=${workOrder}`,
  const handleSearch = async () => {
    setError("");
    setProcessData(null);

    try {
      const response = await axios.get(
        `https://oms-backend-zw7i.onrender.com/api/process/search/by-workorder?workOrder=${workOrder}`,
        {
          headers: {
            "Content-Type": "application/json",
            authorization: "Bearer " + sessionStorage.getItem("accessToken"),
          },
        }
      );

      setProcessData(response.data.data);
    } catch (err) {
      setError("Process not found or an error occurred.");
      console.error(err);
    }
  };

  const calculateTime = (delay) => {
    const hours = Math.floor(delay / 3600);
    const minutes = Math.floor((delay % 3600) / 60);
    const seconds = delay % 60;

    return `${hours}h:${minutes}m:${seconds}s`;
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        height: "100vh",
        width: "100vw",
      }}
    >
      <Box
        sx={{
          paddingTop: 8,
          display: "flex",
          gap: 2,
          flexDirection: "column",
          paddingBottom: 2,
        }}
      >
        <Paper
          sx={{
            padding: 2,
            width: "97vw",
            height: "100vh",
            borderRadius: "15px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              paddingBottom: 2,
            }}
          >
            <Typography variant="h5" color="#565656" fontWeight="bold">
              🔎 Search Process by Work Order
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                justifyContent: "center",
              }}
            >
              <TextField
                label="Enter Work Order"
                variant="outlined"
                onChange={(e) => setWorkOrder(e.target.value)}
              />
              <Button onClick={handleSearch} variant="contained">
                Search
              </Button>
            </Box>
          </Box>

          {error && (
            <Typography variant="subtitle1" color="red">
              {error}
            </Typography>
          )}

          {processData && (
            <Box
              sx={{
                marginTop: "20px",
                padding: 2,
                maxHeight: "65vh",
                overflowY: "auto",
                gap: 5,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "row", gap: 5 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.6)",
                    padding: 5,
                    borderRadius: "15px",
                  }}
                >
                  <Typography variant="h4" color="#6b6d6e" fontWeight="bold">
                    📋 Process Details
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2,
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        textAlign: "right",
                      }}
                    >
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        Work Order :
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        Status :
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        Start Date :
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        End Date :
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        Curing Time :
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        Machine Number :
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        textAlign: "left",
                      }}
                    >
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        {processData.process.workOrder}
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        {processData.process.status}
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        {processData.process.startDate}
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        {processData.process.endDate || "N/A"}
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        {processData.process.curingTime}
                      </Typography>
                      <Typography
                        variant="h6"
                        color="#6b6d6e"
                        fontWeight="bold"
                      >
                        {processData.process.machineNumber}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.6)",
                    padding: 5,
                    borderRadius: "15px",
                  }}
                >
                  <Typography variant="h5" color="#6b6d6e" fontWeight="bold">
                    📝 Steps
                  </Typography>
                  {processData.steps && processData.steps.length > 0 ? (
                    <TableContainer component={Paper}>
                      <Table
                        sx={{ minWidth: 650 }}
                        aria-label="process steps table"
                      >
                        <TableHead>
                          <TableRow>
                            <TableCell>Step #</TableCell>
                            <TableCell>Start Date</TableCell>
                            <TableCell>Start Time</TableCell>
                            <TableCell>End Date</TableCell>
                            <TableCell>End Time</TableCell>
                            <TableCell>Oven</TableCell>
                            <TableCell>Temp</TableCell>
                            <TableCell>Delay</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {processData.steps.map((step) => (
                            <TableRow key={step.stepId}>
                              <TableCell>{step.stepNumber}</TableCell>
                              <TableCell>{step.startDate}</TableCell>
                              <TableCell>{step.startTime}</TableCell>
                              <TableCell>{step.endDate}</TableCell>
                              <TableCell>{step.endTime}</TableCell>
                              <TableCell>{step.ovenNumber}</TableCell>
                              <TableCell>{step.temperature}</TableCell>
                              <TableCell>{calculateTime(step.delay)}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Typography variant="subtitle1" color="red">
                      No steps found.
                    </Typography>
                  )}
                </Box>
              </Box>
            </Box>
          )}
        </Paper>
      </Box>
    </Box>
  );
}
