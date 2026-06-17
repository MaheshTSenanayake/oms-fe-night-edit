import { Box, Typography } from "@mui/material";

import { useAuthContext } from "../../auth/hooks/use-auth-context";

import Iconify from "../Iconify/iconify";

function UserName() {
  const { user } = useAuthContext();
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
          display: "flex",
          flexDirection: "row",
          gap: 30,
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 2,
            alignItems: "center",
          }}
        >
          <Iconify
            color="#333333"
            width={100}
            icon="qlementine-icons:user-16"
          />
          <Typography
            fontSize="24px"
            fontWeight="bold"
            color="#333333"
          >{`${user.fname} ${user.lname}`}</Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography
            textAlign="left"
            fontSize="20px"
            fontWeight="bold"
            color="#979797"
          >
            Role
          </Typography>
          <Typography fontSize="20px" fontWeight="bold" color="#333333">
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default UserName;
