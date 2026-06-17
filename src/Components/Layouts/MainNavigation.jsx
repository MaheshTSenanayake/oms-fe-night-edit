import { useLocation } from "react-router";
import { useEffect, useState } from "react";

import {
  Typography,
  Box,
  AppBar,
  Tabs,
  Tab,
  Menu,
  MenuItem,
} from "@mui/material";

import { paths } from "../../routes/paths";
import { useRouter } from "../../routes/hooks/use-router";
import { useAuthContext } from "../../auth/hooks/use-auth-context";

import logo from "../../assets/oms-logo.png";

import Iconify from "../Iconify/iconify";

function MainNavigation() {
  const router = useRouter();
  const { user_logout, user } = useAuthContext();
  const location = useLocation();

  const [value, setValue] = useState(0);
  const [tabList, setTabList] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    if (location.pathname === "/user") {
      setValue(false);
    }
  }, [location]);

  useEffect(() => {
    if (user?.role === "admin") {
      setTabList([
        { name: "Process", tabNumber: 0 },
        { name: "Sensor", tabNumber: 1 },
        { name: "Oven", tabNumber: 2 },
        { name: "Search Process", tabNumber: 3 },
      ]);
    } else if (user?.role === "user") {
      setTabList([
        { name: "Process", tabNumber: 0 },
        { name: "Sensor", tabNumber: 1 },
        { name: "Oven", tabNumber: 2 },
        { name: "Search Process", tabNumber: 3 },
      ]);
    } else if (user?.role === "viewer") {
      setTabList([{ name: "Process", tabNumber: 0 }]);
    } else {
      setTabList([{ name: "Process", tabNumber: 0 }]);
    }
  }, [user]);

  const logout = () => {
    user_logout();
    router.push(paths.root);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }

  const handleChange = (event, tabNumber) => {
    setValue(tabNumber);

    switch (tabNumber) {
      case 0:
        router.push(paths.process);
        break;
      case 1:
        router.push(paths.addSensor);
        break;
      case 2:
        router.push(paths.addOven);
        break;
      case 3:
        router.push(paths.singleProcess);
        break;
      default:
        break;
    }
  };

  return (
    <AppBar
      sx={{
        backgroundColor: "white",
        paddingLeft: 10,
        paddingRight: 10,
        boxShadow: "0",
      }}
    >
      <Box
        sx={{
          flexDirection: "row",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            cursor: "pointer",
            transition: "transform 0.2s",
            "&:hover": { transform: "scale(1.1)" },
            gap: 2,
          }}
          onClick={() => router.push(paths.process)}
        >
          <img
            src={logo}
            alt="Logo"
            style={{ width: "40px", height: "40px" }}
          />
          <Typography
            variant="h4"
            sx={{
              color: "#333333",
              fontWeight: "bold",
            }}
          >
            OMS
          </Typography>
        </Box>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="navigation tabs"
          >
            {tabList.map((list, index) => (
              <Tab
                label={list?.name}
                value={list?.tabNumber}
                {...a11yProps(list?.tabNumber)}
                key={index}
                sx={{ color: "#565656", fontWeight: "bold", fontSize: "20px" }}
              />
            ))}
          </Tabs>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem
              onClick={() => {
                router.push(paths.user);
                handleMenuClose();
              }}
            >
              <Iconify
                icon="qlementine-icons:user-16"
                color="#5C5C5C"
                sx={{ paddingRight: 2 }}
              />
              <Typography color="#5C5C5C">User</Typography>
            </MenuItem>
            <MenuItem
              onClick={() => {
                logout();
                handleMenuClose();
              }}
            >
              <Iconify
                icon="ic:round-logout"
                color="#5C5C5C"
                sx={{ paddingRight: 2 }}
              />
              <Typography color="#5C5C5C">Logout</Typography>
            </MenuItem>
          </Menu>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
            cursor: "pointer",
          }}
          onClick={handleMenuOpen}
        >
          <Iconify
            icon="qlementine-icons:user-16"
            color="#5C5C5C"
            sx={{ width: "40px", height: "40px" }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              sx={{
                color: "#404040",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              {user?.fname} {user?.lname}
            </Typography>
            <Typography
              sx={{
                color: "#404040",
                textAlign: "left",
              }}
            >
              {user?.role}
            </Typography>
          </Box>
          <Iconify icon="si:expand-more-circle-line" color="#5C5C5C" />
        </Box>
      </Box>
    </AppBar>
  );
}

export default MainNavigation;
