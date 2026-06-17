import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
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

function ViewSingleProcess() {
  const { close_view_process, open_view_process_state, process_steps } =
    useMainContext();

  const [processSteps, setProcessSteps] = useState([]);

  useEffect(() => {
    if (open_view_process_state?.process?.processId) {
      const filteredProcess = process_steps.filter(
        (step) =>
          step.ProcessProcessId === open_view_process_state.process.processId
      );
      setProcessSteps(filteredProcess);
    }
  }, [open_view_process_state?.process?.processId, process_steps]);

  const columns = [
    "Step",
    "Start",
    "End",
    "Duration",
    "Oven No",
    "Temperature",
    "Delay",
  ];

  const calculateDelay = (delay) => {
    const hours = Math.floor(delay / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((delay % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (delay % 60).toString().padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  };

  const calculateDuration = (step) => {
    const endTime = new Date(`${step.endDate} ${step.endTime}`);
    const startTime = new Date(`${step.startDate} ${step.startTime}`);
    const totalDuration = (endTime - startTime) / 1000;
    const duration = totalDuration - step.delay;

    const hours = Math.floor(duration / 3600).toString();
    const minutes = Math.floor((duration % 3600) / 60)
      .toString()
      .padStart(2, "0");

    return `${hours} hours ${minutes} mins`;
  };

  return (
    <Dialog
      open={open_view_process_state?.status || false}
      onClose={close_view_process}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "30px",
          maxWidth: 1000,
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{ bgcolor: "#4880FF1A", color: "#333333" }}
      >
        <Typography variant="h6">
          Work Oder - {open_view_process_state?.process?.workOrder}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ paddingX: 3, paddingY: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              paddingY: 1,
              borderBottom: "1px solid #E0E0E0",
              height: 30,
              paddingTop: 3,
            }}
          >
            <Typography sx={{ color: "#2C3E50", fontWeight: "bold" }}>
              Process Status
            </Typography>
            <Label
              color={
                open_view_process_state?.process?.status === "Complete"
                  ? "success"
                  : "secondary"
              }
              variant="soft"
            >
              {open_view_process_state?.process?.status}
            </Label>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              paddingY: 1,
              borderBottom: "1px solid #E0E0E0",
              height: 30,
              paddingTop: 2,
            }}
          >
            <Typography sx={{ color: "#2C3E50", fontWeight: "bold" }}>
              Start Time
            </Typography>
            <Typography>
              {open_view_process_state?.process?.startDate}{" "}
              {open_view_process_state?.process?.startTime}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              paddingY: 1,
              paddingTop: 2,
              height: 30,
              borderBottom: "1px solid #E0E0E0",
            }}
          >
            <Typography sx={{ color: "#2C3E50", fontWeight: "bold" }}>
              End Time
            </Typography>
            <Typography>
              {open_view_process_state?.process?.endDate}{" "}
              {open_view_process_state?.process?.endTime}
            </Typography>
          </Box>
          <Typography
            variant="h6"
            sx={{
              color: "#2C3E50",
              fontWeight: "bold",
              marginTop: 5,
              marginBottom: 1,
            }}
          >
            Process Steps
          </Typography>

          <TableContainer sx={{ maxHeight: 500, border: "1px solid #D4D4D4" }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell
                      key={index}
                      sx={{
                        color: "#979797",
                        fontWeight: "bold",
                        backgroundColor: "#F5F6FA",
                      }}
                    >
                      {column}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {processSteps.map((step, index) => (
                  <TableRow key={index} hover>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      {step?.stepNumber}
                    </TableCell>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      <Typography>
                        <strong>Date:</strong> {step.startDate}
                      </Typography>
                      <Typography>
                        <strong>Time:</strong> {step.startTime}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      {step.endDate ? (
                        <>
                          <Typography>
                            <strong>Date:</strong> {step.endDate}
                          </Typography>
                          <Typography>
                            <strong>Time:</strong> {step.endTime}
                          </Typography>
                        </>
                      ) : (
                        <Typography>N/A</Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      {calculateDuration(step)}
                    </TableCell>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      {step.ovenNumber}
                    </TableCell>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      {step.temperature}°C
                    </TableCell>
                    <TableCell sx={{ color: "#333333", fontSize: "0.9rem" }}>
                      {calculateDelay(step.delay)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", marginTop: 3 }}
          >
            <Button
              sx={{
                backgroundColor: "#4880FF",
                boxShadow: 0,
                "&:hover": {
                  backgroundColor: "#134ed6",
                  boxShadow: 0,
                },
              }}
              variant="contained"
              onClick={close_view_process}
            >
              Close
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default ViewSingleProcess;
