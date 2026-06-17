import { useState } from "react";

import { Box, Button, IconButton, InputBase, Paper } from "@mui/material";

import ViewSensor from "./view-sensor";
import SensorsTable from "./sensors-table";
import AddSensorDialog from "./add-sensor-dialog";

import DeleteSensorDialog from "./delete-sensor-dialog";
import { useAuthContext } from "../../auth/hooks/use-auth-context";
import { useMainContext } from "../../context/hooks/use-main-context";

import Iconify from "../Iconify/iconify";

function SensorView() {
  const {
    add_new_sensor_dialog_open,
    get_all_sensors,
    all_sensors,
    by_sensor_search_terms_filter,
  } = useMainContext();

  const { user } = useAuthContext();

  const [searchTerm, setSearchTerm] = useState("");

  const onSearch = (searchTerm) => {
    if (!searchTerm || searchTerm === "") {
      get_all_sensors();
      return;
    }
    const filtered = all_sensors.filter((sensor) => {
      return (
        sensor.sensorSeries.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sensor.sensorType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    by_sensor_search_terms_filter(filtered);
  };

  const handleSearch = (event) => {
    const newSearchTerm = event.target.value;
    setSearchTerm(newSearchTerm);
    onSearch(newSearchTerm);
  };

  return (
    <Box sx={{ paddingTop: 8 }}>
      {user.role === "admin" && (
        <Box
          sx={{
            display: "flex",
            marginBottom: 2,
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            startIcon={<Iconify icon="material-symbols:add" />}
            onClick={add_new_sensor_dialog_open}
            sx={{
              backgroundColor: "#4880FF",
              "&:hover": {
                backgroundColor: "#658eee",
              },
              borderRadius: "10px",
              height: 55,
              marginTop: 1,
              boxShadow: 0,
            }}
          >
            Add New
          </Button>
          <Paper
            component="form"
            sx={{
              p: "2px 4px",
              display: "flex",
              alignItems: "center",
              width: 400,
              height: 50,
              marginTop: 1,
              borderRadius: "10px",
              boxShadow: 0,
            }}
          >
            <IconButton sx={{ p: "10px" }} aria-label="menu">
              <Iconify width={40} icon="material-symbols:search" />
            </IconButton>
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Search sensor series"
              value={searchTerm}
              onChange={handleSearch}
            />
          </Paper>
        </Box>
      )}
      <SensorsTable />
      <AddSensorDialog />
      <DeleteSensorDialog />
      <ViewSensor />
    </Box>
  );
}

export default SensorView;
