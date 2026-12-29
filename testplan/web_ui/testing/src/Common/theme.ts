import { createTheme } from "@mui/material/styles";

/** Keeps the Material-UI 4 look. */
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
  },
});
