import { styled } from "@mui/material/styles";

const svg = (viewBox: string, shape: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${shape}</svg>`
  )}")`;

const tick = svg(
  "0 0 20 20",
  '<path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="m6 10 3 3 6-6"/>'
);
const dot = svg("-4 -4 8 8", '<circle r="2" fill="#fff"/>');

/**
 * Checkbox or radio button.
 */
const CheckInput = styled("input")({
  flexShrink: 0,
  width: "1em",
  height: "1em",
  marginTop: "0.25em",
  verticalAlign: "top",
  appearance: "none",
  backgroundColor: "white",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "contain",
  border: "1px solid #dee2e6",
  printColorAdjust: "exact",
  "&[type=checkbox]": {
    borderRadius: "0.25em",
  },
  "&[type=radio]": {
    borderRadius: "50%",
  },
  "&:active": {
    filter: "brightness(90%)",
  },
  "&:focus": {
    borderColor: "#86b7fe",
    boxShadow: "0 0 0 0.25rem rgba(13, 110, 253, 0.25)",
  },
  "&:checked": {
    backgroundColor: "#0d6efd",
    borderColor: "#0d6efd",
  },
  "&:checked[type=checkbox]": {
    backgroundImage: tick,
  },
  "&:checked[type=radio]": {
    backgroundImage: dot,
  },
});

export default CheckInput;
