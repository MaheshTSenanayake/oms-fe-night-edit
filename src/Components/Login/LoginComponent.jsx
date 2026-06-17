import { useEffect, useState } from "react";

import {
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import { useRouter } from "../../routes/hooks/use-router";
import { useAuthContext } from "../../auth/hooks/use-auth-context";
import MessageComponent from "../../auth/AuthMessage/auth-message";
import { useSearchParams } from "../../routes/hooks/use-search-params";

import Iconify from "../Iconify/iconify";

import logo from "../../assets/oms-logo.png";
import loginComponentImage from "../../assets/login-component-image.png";

const LoginComponent = () => {
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo");
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayPassword, setDisplayPassword] = useState(false);

  const { user_login, user, user_login_loading_state } = useAuthContext();

  useEffect(() => {
    if (user !== null) {
      router.push("/process");
    }
  }, [user]);

  const reset = () => {
    setEmail("");
    setPassword("");
  };

  const getEmail = (e) => {
    setEmail(e.target.value);
  };

  const getPassword = (e) => {
    setPassword(e.target.value);
  };

  const login = () => {
    const loginDetails = {
      email: email,
      password: password,
    };
    user_login(loginDetails);
    router.push(returnTo || "/process");
    reset();
  };

  const keyEnterLogin = (key) => {
    if (key.code === "Enter") {
      login();
    }
  };

  const handleDisplayPassword = () => {
    setDisplayPassword((prevState) => !prevState);
  };

  return (
    <Box
      sx={{
        width: "1164px",
        height: "700px",
        backgroundColor: "#fff",
        borderRadius: "20px",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "row" }}>
        <Box
          sx={{
            width: "50%",
            height: "700px",
            backgroundImage: `url(${loginComponentImage})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            borderTopLeftRadius: "20px",
            borderBottomLeftRadius: "20px",
          }}
        />
        <Box
          sx={{
            width: "50%",
          }}
        >
          <div style={{ padding: 100 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                marginBottom: 5,
              }}
            >
              <img
                src={logo}
                alt="Logo"
                style={{ width: "40px", height: "40px" }}
              />
              <Typography
                variant="h4"
                color="#333333"
                sx={{ fontWeight: "bold" }}
                gutterBottom
              >
                OMS
              </Typography>
            </Box>
            <Typography
              variant="h4"
              color="#333333"
              align="center"
              sx={{ fontWeight: "bold", marginBottom: 5 }}
            >
              Login
            </Typography>
            <Typography
              fontSize="14px"
              color="#333333"
              align="left"
              sx={{ fontWeight: "bold", marginBottom: "2px" }} // Reduce margin bottom further
            >
              Email Address
            </Typography>
            <TextField
              fullWidth
              label="Enter Email Address"
              variant="outlined"
              margin="normal"
              onChange={(e) => getEmail(e)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify
                      icon="mdi:email-outline"
                      sx={{
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                marginTop: "0",
                marginBottom: 3,
              }}
            />

            <Typography
              fontSize="14px"
              color="#333333"
              align="left"
              sx={{ fontWeight: "bold", marginBottom: "4px" }} // Reduced gap
            >
              Password
            </Typography>
            <TextField
              fullWidth
              label="Enter password"
              variant="outlined"
              margin="normal"
              type={displayPassword ? "text" : "password"}
              onChange={(e) => getPassword(e)}
              onKeyDown={(key) => keyEnterLogin(key)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify
                      icon={
                        displayPassword
                          ? "mdi:eye-off-outline"
                          : "mdi:eye-outline"
                      }
                      onClick={handleDisplayPassword}
                      sx={{
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                marginTop: "0",
              }}
            />
            <Button
              fullWidth
              variant="contained"
              color="primary"
              sx={{
                marginTop: 2,
                paddingY: 1,
                backgroundColor: "#4132E4",
                "&:hover": {
                  backgroundColor: "#4f47a6",
                },
                boxShadow: 0,
              }}
              onClick={login}
            >
              {user_login_loading_state ? "Login..." : "LOGIN"}
            </Button>
            <MessageComponent />
          </div>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginComponent;
