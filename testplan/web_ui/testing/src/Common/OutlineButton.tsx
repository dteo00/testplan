import Button, { type ButtonProps } from "@mui/material/Button";

const GREY = "#6c757d";
const filled = { color: "white", backgroundColor: GREY };

/**
 * Small grey outline button.
 */
const OutlineButton = ({
  active = false,
  ...props
}: ButtonProps & { active?: boolean }) => (
  <Button
    disableRipple
    {...props}
    sx={{
      display: "inline-block",
      minWidth: 0,
      padding: "0.25rem 0.5rem",
      fontFamily: "inherit",
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: "normal",
      textTransform: "none",
      color: GREY,
      border: `1px solid ${GREY}`,
      borderRadius: "0.25rem",
      "&:hover": filled,
      "&.Mui-focusVisible": {
        ...filled,
        boxShadow: "0 0 0 0.25rem rgba(108, 117, 125, 0.5)",
      },
      ...(active && filled),
    }}
  />
);

export default OutlineButton;
