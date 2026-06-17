import { Box, Paper } from "@mui/material";

import FilterBox from "./filter-box";
import ProcessTable from "./process-table";
import AddProcessDialog from "./add-process-dialog";
import ViewSingleProcess from "./view-single-process";

import NextStepDialog from "./next-step-dialog";

function ProcessView() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginBottom: 2,
        gap: 2,
        paddingTop: 8,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 2,
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            backgroundColor: "#ffffff",
            padding: 1,
            marginBottom: 2,
            borderRadius: "10px",
          }}
        >
          <FilterBox />
        </Box>
        <Paper
          sx={{
            overflow: "hidden",
            boxShadow: 0,
            borderRadius: "14px",
            border: "0.6px solid #D5D5D5",
          }}
        >
          <ProcessTable />
        </Paper>
      </Box>
      <AddProcessDialog />
      <ViewSingleProcess />
      <NextStepDialog />
    </Box>
  );
}

export default ProcessView;
