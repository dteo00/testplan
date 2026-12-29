import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { DARK_GREY } from "../Common/defaults";

/**
 * Clickable icon on the toolbar.
 */
const ToolbarIcon = styled(FontAwesomeIcon)({
  textDecoration: "none",
  position: "relative",
  display: "inline-block",
  cursor: "pointer",
  color: "white",
  padding: "0.75em 0em 0.75em 0em",
  "&&&": {
    boxSizing: "border-box",
    height: "2.5em",
    width: "2.5em",
  },
  "&:hover": {
    color: DARK_GREY,
  },
});

export default ToolbarIcon;
