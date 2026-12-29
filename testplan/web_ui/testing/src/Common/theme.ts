import { createTheme } from "@mui/material/styles";

/** Keeps the Material-UI 4 and Bootstrap look. */
export const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { color: "inherit" },
      styleOverrides: {
        root: ({ theme }) => ({ color: theme.palette.text.primary }),
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        action: { marginTop: -8, marginBottom: 0 },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          overflow: "hidden",
          "&.Mui-focusVisible": {
            backgroundColor: theme.palette.action.selected,
          },
        }),
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true, enterDelay: 0, leaveDelay: 50 },
      styleOverrides: {
        popper: {
          '&&[data-popper-placement*="top"] .MuiTooltip-tooltip': {
            marginBottom: "0.4rem",
          },
          '&&[data-popper-placement*="bottom"] .MuiTooltip-tooltip': {
            marginTop: "0.4rem",
          },
        },
        tooltip: {
          maxWidth: 200,
          padding: "0.25rem 0.5rem",
          fontFamily: "inherit",
          fontSize: "0.875rem",
          fontWeight: 400,
          lineHeight: 1.5,
          textAlign: "center",
          borderRadius: "0.375rem",
          backgroundColor: "rgba(0, 0, 0, 0.9)",
        },
        arrow: {
          fontSize: "0.8rem",
          color: "rgba(0, 0, 0, 0.9)",
        },
      },
    },
  },
});
