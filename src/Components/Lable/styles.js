import styled from "@emotion/styled";
import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";

// ----------------------------------------------------------------------

export const StyledLabel = styled(Box, {
  shouldForwardProp: (prop) => prop !== "ownerState",
})(({ theme, ownerState = {} }) => {
  const { variant = "filled", color = "default" } = ownerState;
  const isLightMode = theme.palette.mode === "light";

  const variantStyles = {
    filled: {
      ...(color === "default"
        ? {
            color: isLightMode
              ? theme.palette.common.white
              : theme.palette.grey[800],
            backgroundColor: theme.palette.text.primary,
          }
        : {
            color: theme.palette[color]?.contrastText,
            backgroundColor: theme.palette[color]?.main,
          }),
    },
    outlined: {
      ...(color === "default"
        ? {
            backgroundColor: "transparent",
            color: theme.palette.text.primary,
            border: `2px solid ${theme.palette.text.primary}`,
          }
        : {
            backgroundColor: "transparent",
            color: theme.palette[color]?.main,
            border: `2px solid ${theme.palette[color]?.main}`,
          }),
    },
    soft: {
      ...(color === "default"
        ? {
            color: theme.palette.text.secondary,
            backgroundColor: alpha(theme.palette.grey[500], 0.16),
          }
        : {
            color: theme.palette[color]?.[isLightMode ? "dark" : "light"],
            backgroundColor: alpha(theme.palette[color]?.main, 0.16),
          }),
    },
  };

  return {
    height: 24,
    minWidth: 24,
    lineHeight: 0,
    borderRadius: 6,
    cursor: "default",
    alignItems: "center",
    whiteSpace: "nowrap",
    display: "inline-flex",
    justifyContent: "center",
    textTransform: "capitalize",
    padding: theme.spacing(0, 0.75),
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightBold,
    transition: theme.transitions.create("all", {
      duration: theme.transitions.duration.shorter,
    }),
    ...variantStyles[variant], // Apply styles based on the variant
  };
});
