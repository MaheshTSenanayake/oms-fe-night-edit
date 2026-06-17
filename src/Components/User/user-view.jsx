import { Box } from "@mui/material";

import BasicInfo from "./basic-info";
import SecurityInfo from "./security-info";
import MessageComponent from "../../auth/AuthMessage/auth-message";

import UserName from "./user-name";
import InfoEditDialog from "./info-edit-dialog";

function UserView() {
  return (
    <Box
      sx={{
        paddingTop: 8,
        paddingBottom: 2,
        display: "flex",
      }}
    >
      <Box
        sx={{
          paddingLeft: 5,
          paddingRight: 5,
          borderRadius: "20px",
          boxShadow: 0,
          border: "0.5px solid #D5D5D580",
          width: "1700px",
          backgroundColor: "#ffffff",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
            padding: 5,
          }}
        >
          <UserName />
          <BasicInfo />
          <SecurityInfo />
          <InfoEditDialog />
          <MessageComponent />
        </Box>
      </Box>
    </Box>
  );
}

export default UserView;
