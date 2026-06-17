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

function AddOvenDialog() {
  const {
    add_new_oven_open_state,
    add_new_oven_dialog_close,
    add_new_oven,
    add_new_oven_loading,
  } = useMainContext();

  useEffect(() => {}, [add_new_oven_loading]);

  const [ovenName, setOvenName] = useState("");

  const handleChange = (e) => {
    setOvenName(e.target.value);
  };

  const reset = () => {
    setOvenName("");
  };

  const handleSubmit = () => {
    add_new_oven({ oven_name: ovenName });
    reset();
  };

  return (
    <Dialog
      open={add_new_oven_open_state}
      onClose={add_new_oven_dialog_close}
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
        <Typography variant="h6">Add New Oven</Typography>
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
          <TextField
            name="ovenName"
            label="Oven Name"
            variant="outlined"
            value={ovenName}
            onChange={handleChange}
            fullWidth
            required
            sx={{ backgroundColor: "#F9F9F9" }}
          />
          <Box sx={{ pt: 2, textAlign: "right" }}>
            <Button
              sx={{
                backgroundColor: "#4880FF",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#5379d0",
                },
                boxShadow: 0,
              }}
              variant="contained"
              onClick={handleSubmit}
            >
              {add_new_oven_loading ? "Adding..." : "Add Oven"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default AddOvenDialog;
