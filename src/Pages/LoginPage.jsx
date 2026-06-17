import { Box } from "@mui/material";

import LoginComponent from "../Components/Login/LoginComponent";

import bgImage from "../assets/login-background image.png";

function LoginPage() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        width: "100vw",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        backgroundBlendMode: "overlay",
      }}
    >
      <LoginComponent />
    </Box>
  );
}

export default LoginPage;
