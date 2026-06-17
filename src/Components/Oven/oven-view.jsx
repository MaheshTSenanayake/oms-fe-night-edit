import { Box } from "@mui/material";

import OvenCard from "./oven-card";
import AddOvenDialog from "./add-oven-dialog";
import UpdateTemperatureDialog from "./update-temperature-dialog";

import { useMainContext } from "../../context/hooks/use-main-context";
import { useAuthContext } from "../../auth/hooks/use-auth-context";

import "./ovenView.css";

function OvenView() {
  const {
    all_ovens,
    add_new_oven_dialog_open,
    update_oven_temperature_dialog_open,
  } = useMainContext();

  const { user } = useAuthContext();

  return (
    <Box sx={{ paddingTop: 8, paddingBottom: 2 }}>
      <div className="oven-grid">
        {all_ovens.map((oven, index) => (
          <OvenCard
            key={index}
            oven={`Oven No: ${oven.oven_name}`}
            temperature={oven.temperature}
            onClickFunction={() => update_oven_temperature_dialog_open(oven)}
          />
        ))}
        {user?.role === "admin" && (
          <OvenCard
            onClickFunction={add_new_oven_dialog_open}
            oven="Add New Oven"
          />
        )}
      </div>
      <AddOvenDialog />
      <UpdateTemperatureDialog />
    </Box>
  );
}

export default OvenView;
