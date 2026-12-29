import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import SvgIcon from "@mui/material/SvgIcon";

/**
 * Dialog at the top of the page.
 */
const Modal = ({
  open,
  onClose,
  title,
  size,
  footer,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  size: "lg" | "xl";
  footer?: ReactNode;
  children: ReactNode;
}) => (
  <Dialog
    open={open}
    onClose={onClose}
    scroll="body"
    maxWidth={false}
    transitionDuration={150}
    slotProps={{
      paper: {
        "aria-label": title,
        elevation: 0,
        sx: size === "xl" ? { ...paperStyle, ...extraLarge } : paperStyle,
      },
    }}
  >
    <Box sx={styles.header}>
      <Box component="h5" sx={styles.title}>
        {title}
      </Box>
      <IconButton
        aria-label="Close"
        disableRipple
        onClick={onClose}
        sx={styles.close}
      >
        <SvgIcon viewBox="0 0 16 16" sx={{ fontSize: "1em" }}>
          <path d="M.293.293a1 1 0 0 1 1.414 0L8 6.586 14.293.293a1 1 0 1 1 1.414 1.414L9.414 8l6.293 6.293a1 1 0 0 1-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L6.586 8 .293 1.707a1 1 0 0 1 0-1.414" />
        </SvgIcon>
      </IconButton>
    </Box>
    <Box sx={{ padding: "1rem" }}>{children}</Box>
    {footer && <Box sx={styles.footer}>{footer}</Box>}
  </Dialog>
);

const paperStyle = {
  verticalAlign: "top",
  width: "calc(100% - 1rem)",
  maxWidth: "none",
  margin: "0.5rem",
  color: "#212529",
  backgroundClip: "padding-box",
  border: "1px solid rgba(0, 0, 0, 0.175)",
  borderRadius: "0.5rem",
  "@media (min-width: 576px)": {
    maxWidth: "500px",
    marginY: "1.75rem",
  },
  "@media (min-width: 992px)": {
    maxWidth: "800px",
  },
};

const extraLarge = {
  "@media (min-width: 1200px)": {
    maxWidth: "1140px",
  },
};

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    padding: "1rem",
    borderBottom: "1px solid #dee2e6",
  },
  title: {
    marginBottom: 0,
    lineHeight: 1.5,
  },
  close: {
    margin: "-0.5rem -0.5rem -0.5rem auto",
    padding: "0.5rem",
    fontSize: "1rem",
    color: "black",
    borderRadius: "0.375rem",
    opacity: 0.5,
    "&:hover": {
      backgroundColor: "transparent",
      opacity: 0.75,
    },
    "&:focus": {
      boxShadow: "0 0 0 0.25rem rgba(13, 110, 253, 0.25)",
      opacity: 1,
    },
  },
  footer: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: "0.75rem",
    borderTop: "1px solid #dee2e6",
    "& > *": {
      margin: "0.25rem",
    },
  },
};

export default Modal;
