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

function InfoEditDialog() {
  const {
    user,
    user_info_edit_dialog_open_state,
    user_info_dialog_close,
    updating_user_info_loading_state,
    change_user_info,
  } = useAuthContext();

  const initialFormState = {
    fName: "",
    lName: "",
    email: "",
    address: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [firstNameErrorState, setFirstNameErrorState] = useState(false);
  const [firstNameErrorMsg, setFirstNameErrorMsg] = useState("");
  const [lastNameErrorState, setLastNameErrorState] = useState(false);
  const [lastNameErrorMsg, setLastNameErrorMsg] = useState("");
  const [emailErrorState, setEmailErrorState] = useState(false);
  const [emailErrorMsg, setEmailErrorMsg] = useState("");
  const [addressErrorState, setAddressErrorState] = useState(false);
  const [addressErrorMsg, setAddressErrorMsg] = useState("");
  const [activateUpdateButton, setActivateUpdateButton] = useState(true);

  useEffect(() => {
    setFormData((prevState) => ({
      ...prevState,
      fName: user.fname,
      lName: user.lname,
      email: user.email,
      address: user.address,
      id: user.id,
    }));
  }, [user]);

  const handleFirstNameChange = (e) => {
    const { name, value } = e.target;
    if (value === "") {
      setFirstNameErrorState(true);
      setFirstNameErrorMsg("Enter first Name");
      setActivateUpdateButton(true);
    } else {
      setFirstNameErrorState(false);
      setFirstNameErrorMsg("");
      setActivateUpdateButton(false);
    }
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleLastNameChange = (e) => {
    const { name, value } = e.target;
    if (value === "") {
      setLastNameErrorState(true);
      setLastNameErrorMsg("Enter first Name");
      setActivateUpdateButton(true);
    } else {
      setLastNameErrorState(false);
      setLastNameErrorMsg("");
      setActivateUpdateButton(false);
    }
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleEmailChange = (e) => {
    const { name, value } = e.target;

    // Stricter email validation regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(value)) {
      setEmailErrorState(true);
      setEmailErrorMsg("Enter a valid email address");
      setActivateUpdateButton(true);
    } else {
      setEmailErrorState(false);
      setEmailErrorMsg("");
      setActivateUpdateButton(false);
    }

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    if (value === "") {
      setAddressErrorState(true);
      setAddressErrorMsg("Enter first Name");
      setActivateUpdateButton(true);
    } else {
      setAddressErrorState(false);
      setAddressErrorMsg("");
      setActivateUpdateButton(false);
    }
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const reset = () => {
    setActivateUpdateButton(true);
    setFormData(initialFormState);
  };

  const handleSubmit = () => {
    change_user_info(formData);
    reset();
  };

  return (
    <Dialog
      open={user_info_edit_dialog_open_state}
      onClose={user_info_dialog_close}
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
        <Typography variant="h6">Edit Personal Information</Typography>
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
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
            }}
          >
            <TextField
              name="fName"
              label="First Name"
              variant="outlined"
              value={formData.fName}
              onChange={handleFirstNameChange}
              fullWidth
              required
              sx={{ backgroundColor: "#F9F9F9" }}
              error={firstNameErrorState}
              helperText={firstNameErrorMsg}
            />
            <TextField
              name="lName"
              label="Last Name"
              variant="outlined"
              value={formData.lName}
              onChange={handleLastNameChange}
              fullWidth
              required
              sx={{ backgroundColor: "#F9F9F9" }}
              error={lastNameErrorState}
              helperText={lastNameErrorMsg}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
            }}
          >
            <TextField
              name="email"
              label="Email"
              variant="outlined"
              value={formData.email}
              onChange={handleEmailChange}
              fullWidth
              required
              sx={{ backgroundColor: "#F9F9F9" }}
              error={emailErrorState}
              helperText={emailErrorMsg}
            />
            <TextField
              name="address"
              label="Address"
              variant="outlined"
              value={formData.address}
              onChange={handleAddressChange}
              fullWidth
              required
              sx={{ backgroundColor: "#F9F9F9" }}
              error={addressErrorState}
              helperText={addressErrorMsg}
            />
          </Box>
          <Box
            sx={{
              pt: 2,
              textAlign: "right",
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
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
              disabled={activateUpdateButton}
            >
              {updating_user_info_loading_state ? "Updating..." : "Update"}
            </Button>
            <Button
              sx={{
                backgroundColor: "#f82c2c",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#9d0404",
                },
                boxShadow: 0,
              }}
              variant="contained"
              onClick={user_info_dialog_close}
            >
              Close
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default InfoEditDialog;
