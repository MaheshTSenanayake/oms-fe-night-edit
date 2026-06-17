import { Box, Button, Typography } from "@mui/material";

import { useAuthContext } from "../../auth/hooks/use-auth-context";

import Iconify from "../Iconify/iconify";

function BasicInfo() {
  const { user, user_info_dialog_open } = useAuthContext();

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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              flexDirection: "row",
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Iconify
              width={30}
              color="#333333"
              icon="material-symbols:info-outline"
            />
            <Typography
              textAlign="left"
              color="#333333"
              variant="h5"
              fontWeight="bold"
            >
              Personal Information
            </Typography>
          </Box>
          <Button
            startIcon={<Iconify icon="ic:round-edit" color="#ffffff" />}
            sx={{ backgroundColor: "#4880FF", color: "#ffffff", boxShadow: 0 }}
            onClick={user_info_dialog_open}
          >
            Edit
          </Button>
        </Box>
        <Box
          sx={{
            flexDirection: "row",
            display: "flex",
            gap: 50,
          }}
        >
          <Box
            sx={{
              flexDirection: "column",
              display: "flex",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#979797"
                fontSize="18px"
              >
                First Name
              </Typography>
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#333333"
                fontSize="18px"
              >
                {user.fname}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#979797"
                fontSize="18px"
              >
                Email Address
              </Typography>
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#333333"
                fontSize="18px"
              >
                {user.email}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              flexDirection: "column",
              display: "flex",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#979797"
                fontSize="18px"
              >
                Last Name
              </Typography>
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#333333"
                fontSize="18px"
              >
                {user.lname}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#979797"
                fontSize="18px"
              >
                Address
              </Typography>
              <Typography
                fontWeight="bold"
                textAlign="left"
                color="#333333"
                fontSize="18px"
              >
                {user.address}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default BasicInfo;
