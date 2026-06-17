import PropTypes from "prop-types";

import { Box, Typography } from "@mui/material";

import ovenImage from "../../assets/Oven.png";
import addOven from "../../assets/AddOven.png";
import temperatureBg from "../../assets/TemperatureBG.png";

function OvenCard(props) {
  const { oven, temperature, onClickFunction } = props;
  return (
    <Box
      sx={{
        borderRadius: "20px",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        backgroundColor: "#FFFFFF",
        cursor: "pointer",
      }}
      onClick={onClickFunction}
    >
      <Typography
        sx={{ fontWeight: "bold", marginBottom: 1 }}
        color="#000000"
        fontSize="20px"
      >
        {oven}
      </Typography>
      <img
        src={ovenImage}
        alt="Oven"
        style={{
          width: "240px",
          height: "210px",
        }}
      />
      <Box
        sx={{
          position: "relative",
          width: "170px",
          height: "170px",
          alignItems: "center",
        }}
      >
        {oven === "Add New Oven" ? (
          <img
            src={addOven}
            alt="Temp background"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        ) : (
          <div>
            <img
              src={temperatureBg}
              alt="Temp background"
              style={{
                width: "100%",
                height: "100%",
              }}
            />
            <Typography
              sx={{
                position: "absolute",
                top: "55%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "#000000",
                fontWeight: "bold",
                fontSize: "32px",
              }}
            >
              {temperature || 0}°C
            </Typography>
          </div>
        )}
      </Box>
    </Box>
  );
}

OvenCard.propTypes = {
  oven: PropTypes.string.isRequired,
  onClickFunction: PropTypes.func,
  temperature: PropTypes.number,
};

export default OvenCard;
