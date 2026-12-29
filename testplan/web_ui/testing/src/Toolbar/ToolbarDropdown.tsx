import { useState, type ReactNode } from "react";
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import Box from "@mui/material/Box";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { styled } from "@mui/material/styles";

import styles from "./navStyles";
import ToolbarIcon from "./ToolbarIcon";

/**
 * Toolbar icon that opens a menu.
 */
const ToolbarDropdown = ({
  icon,
  title,
  alignEnd = false,
  children,
}: {
  icon: IconProp;
  title: string;
  alignEnd?: boolean;
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <li
        style={{ position: "relative" }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
      >
        <div style={styles.buttonsBar}>
          <Box
            component="button"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            sx={toggleStyle}
          >
            <ToolbarIcon icon={icon} title={title} />
          </Box>
        </div>
        <Box
          sx={{
            ...menuStyle,
            display: open ? "block" : "none",
            ...(alignEnd ? { right: 0 } : { left: 0 }),
          }}
        >
          {children}
        </Box>
      </li>
    </ClickAwayListener>
  );
};

export const DropdownHeader = styled("h6")({
  padding: "0.5rem 1rem",
  marginBottom: 0,
  fontSize: "0.875rem",
  color: "#6c757d",
  whiteSpace: "nowrap",
});

export const DropdownDivider = styled("div")({
  height: 0,
  margin: "0.5rem 0",
  borderTop: "1px solid rgba(0, 0, 0, 0.175)",
});

export const DropdownItem = styled("div")({
  overflow: "hidden",
  whiteSpace: "nowrap",
  "&:hover, &:focus-within": {
    backgroundColor: "#f8f9fa",
  },
  "&:active": {
    color: "white",
    backgroundColor: "#0d6efd",
  },
});

const toggleStyle = {
  display: "block",
  padding: 0,
  color: "inherit",
  background: "none",
  border: 0,
  "&:focus-visible": {
    boxShadow: "0 0 0 0.25rem rgba(13, 110, 253, 0.25)",
  },
};

const menuStyle = {
  position: "absolute",
  top: "100%",
  zIndex: 1000,
  minWidth: "10rem",
  marginTop: "-0.3em",
  paddingY: "0.5rem",
  color: "#212529",
  textAlign: "left",
  backgroundColor: "white",
  backgroundClip: "padding-box",
  border: "1px solid rgba(0, 0, 0, 0.175)",
  borderRadius: "0.375rem",
};

export default ToolbarDropdown;
