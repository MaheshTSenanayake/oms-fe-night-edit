import { Box } from "@mui/material";

import UserView from "../Components/User/user-view";

function UserPage() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        width: "100vw",
        height: "100vh",
      }}
    >
      <UserView />
    </Box>
  );
}

export default UserPage;
