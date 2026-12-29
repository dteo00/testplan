import { styled } from "@mui/material/styles";

/**
 * Table with a border on each cell.
 */
const BorderedTable = styled("table")({
  width: "100%",
  marginBottom: "1rem",
  verticalAlign: "top",
  borderColor: "#dee2e6",
  "& > thead": {
    verticalAlign: "bottom",
  },
  "& > tbody": {
    verticalAlign: "inherit",
  },
  "& > * > tr": {
    borderWidth: "1px 0",
  },
  "& > * > tr > *": {
    padding: "0.5rem",
    color: "black",
    backgroundColor: "white",
    borderWidth: "0 1px",
  },
});

export default BorderedTable;
