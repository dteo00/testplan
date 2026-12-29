import Button, { type ButtonProps } from "@mui/material/Button";

const colours = {
  light: {
    color: "black",
    backgroundColor: "#f8f9fa",
    borderColor: "#f8f9fa",
    "&:hover, &.Mui-focusVisible": {
      backgroundColor: "#d3d4d5",
      borderColor: "#c6c7c8",
    },
    "&.Mui-focusVisible": {
      boxShadow: "0 0 0 0.25rem rgba(211, 212, 213, 0.5)",
    },
  },
  primary: {
    color: "white",
    backgroundColor: "#0d6efd",
    borderColor: "#0d6efd",
    "&:hover, &.Mui-focusVisible": {
      backgroundColor: "#0b5ed7",
      borderColor: "#0a58ca",
    },
    "&.Mui-focusVisible": {
      boxShadow: "0 0 0 0.25rem rgba(49, 132, 253, 0.5)",
    },
    "&.Mui-disabled": {
      color: "white",
      opacity: 0.65,
    },
  },
};

/**
 * Button with a solid background.
 */
const FilledButton = ({
  colour,
  ...props
}: ButtonProps & { colour: keyof typeof colours }) => (
  <Button
    disableRipple
    {...props}
    sx={{
      minWidth: 0,
      padding: "0.375rem 0.75rem",
      fontFamily: "inherit",
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: "normal",
      textTransform: "none",
      border: "1px solid",
      borderRadius: "0.375rem",
      ...colours[colour],
    }}
  />
);

export default FilledButton;
