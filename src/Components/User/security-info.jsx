import { useEffect, useState } from "react";

import {
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import { useAuthContext } from "../../auth/hooks/use-auth-context";
import Iconify from "../Iconify/iconify";

function SecurityInfo() {
  const { user, change_password, update_password_loading_state } =
    useAuthContext();

  const [activateUpdateButton, setActiveUpdateButton] = useState(true);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordErrState, setConfirmPasswordErrState] = useState(false);
  const [confirmPasswordErrMsg, setConfirmPasswordErrMsg] = useState("");
  const [displayCurrentPassword, setDisplayCurrentPassword] = useState(false);
  const [displayNewPassword, setDisplayNewPassword] = useState(false);
  const [displayConfirmPassword, setDisplayConfirmPassword] = useState(false);

  useEffect(() => {
    if (
      newPassword === "" ||
      newPassword !== confirmPassword ||
      currentPassword === ""
    ) {
      setActiveUpdateButton(true);
    } else {
      setActiveUpdateButton(false);
    }
  }, [newPassword, confirmPassword, currentPassword]);

  const handleCurrentPassword = (e) => {
    setCurrentPassword(e.target.value);
  };
  const handleNewPassword = (e) => {
    setNewPassword(e.target.value);
  };
  const handleConfirmPassword = (e) => {
    if (newPassword !== e.target.value) {
      setConfirmPasswordErrState(true);
      setConfirmPasswordErrMsg("Password do not match");
    } else {
      setConfirmPasswordErrState(false);
      setConfirmPasswordErrMsg("");
    }
    setConfirmPassword(e.target.value);
  };

  const handleDisplayCurrentPassword = () => {
    setDisplayCurrentPassword((prevState) => !prevState);
  };
  const handleDisplayNewPassword = () => {
    setDisplayNewPassword((prevState) => !prevState);
  };
  const handleDisplayConfirmPassword = () => {
    setDisplayConfirmPassword((prevState) => !prevState);
  };

  const reset = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setConfirmPasswordErrState(false);
    setConfirmPasswordErrMsg("");
  };

  const submitNewPassword = () => {
    const passwordData = {
      email: user.email,
      oldPassword: currentPassword,
      newPassword: newPassword,
    };
    change_password(passwordData);
    reset();
  };

  return (
    <Box
      sx={{
        backgroundColor: "#F7FAFF",
        boxShadow: 0,
        padding: 5,
        borderRadius: "10px",
        textAlign: "center",
        border: "1px solid #4880FF",
        width: "100%",
      }}
    >
      <Box
        sx={{
          flexDirection: "column",
          display: "flex",
          gap: 5,
        }}
      >
        <Box
          sx={{
            flexDirection: "row",
            display: "flex",
            gap: 2,
          }}
        >
          <Iconify
            width={30}
            color="#333333"
            icon="mdi:security-lock-outline"
          />
          <Typography
            textAlign="left"
            color="#333333"
            variant="h5"
            fontWeight="bold"
          >
            Security Information
          </Typography>
        </Box>
        <Box
          sx={{
            flexDirection: "column",
            display: "flex",
            gap: 2,
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              flexDirection: "row",
              display: "flex",
              gap: 2,
              justifyContent: "center",
            }}
          >
            <TextField
              name="currentPassword"
              label="Current Password"
              variant="outlined"
              value={currentPassword}
              type={displayCurrentPassword ? "text" : "password"}
              fullWidth
              onChange={handleCurrentPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify
                      icon={
                        displayCurrentPassword
                          ? "mdi:eye-off-outline"
                          : "mdi:eye-outline"
                      }
                      onClick={handleDisplayCurrentPassword}
                      sx={{
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            ></TextField>
            <TextField
              name="newPassword"
              label="New Password"
              variant="outlined"
              value={newPassword}
              type={displayNewPassword ? "text" : "password"}
              fullWidth
              onChange={handleNewPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify
                      icon={
                        displayNewPassword
                          ? "mdi:eye-off-outline"
                          : "mdi:eye-outline"
                      }
                      onClick={handleDisplayNewPassword}
                      sx={{
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            ></TextField>
            <TextField
              name="confirmPassword"
              label="Confirm Password"
              variant="outlined"
              value={confirmPassword}
              type={displayConfirmPassword ? "text" : "password"}
              fullWidth
              onChange={handleConfirmPassword}
              error={confirmPasswordErrState}
              helperText={confirmPasswordErrMsg}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify
                      icon={
                        displayConfirmPassword
                          ? "mdi:eye-off-outline"
                          : "mdi:eye-outline"
                      }
                      onClick={handleDisplayConfirmPassword}
                      sx={{
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            ></TextField>
          </Box>
          <Box
            sx={{
              textAlign: "right",
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#4880FF",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#555",
                },
                boxShadow: 0,
              }}
              onClick={submitNewPassword}
              disabled={activateUpdateButton}
            >
              {update_password_loading_state
                ? "Updating..."
                : "Change Password"}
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
              onClick={reset}
            >
              Clear
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default SecurityInfo;
