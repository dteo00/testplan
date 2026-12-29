/**
 * Styles for the toolbar component.
 */
import type { CSSProperties } from "react";

import {
  GREEN,
  DARK_GREEN,
  RED,
  DARK_RED,
  ORANGE,
  DARK_ORANGE,
  BLACK,
  DARK_GREY,
} from "../Common/defaults";

const styles = {
  filterBox: {
    float: "left",
    height: "100%",
  },
  buttonsBar: {
    float: "left",
    height: "100%",
    lineHeight: "100%",
    color: "white",
  },
  filterLabel: {
    width: "100%",
    cursor: "pointer",
    padding: "0.2em",
    paddingRight: "1em",
    marginLeft: "2em",
  },
  filterLabel_indent1: {
    marginLeft: "3em",
  },
  filterGroupRed: {
    color: RED,
    fontWeight: "bold",
  },
  filterGroupBlack: {
    color: BLACK,
    fontWeight: "bold",
  },
  filterGroupGreen: {
    color: GREEN,
    fontWeight: "bold",
  },
  filterGroupAmber: {
    color: DARK_ORANGE,
    fontWeight: "bold",
  },
  filterLabel_indent2: {
    marginLeft: "4em",
  },
  toolbarInactive: {
    cursor: "auto",
    color: DARK_GREY,
  },
  toolbarUnknown: {
    backgroundColor: BLACK,
    color: "white",
  },
  toolbarUnstable: {
    backgroundColor: ORANGE,
    color: "white",
  },
  toolbarPassed: {
    backgroundColor: GREEN,
    color: "white",
  },
  toolbarFailed: {
    backgroundColor: RED,
    color: "white",
  },
  toolbarButtonToggledUnknown: {
    backgroundColor: "black",
    color: "white",
  },
  toolbarButtonToggledUnstable: {
    backgroundColor: DARK_ORANGE,
    color: "white",
  },
  toolbarButtonToggledPassed: {
    backgroundColor: DARK_GREEN,
    color: "white",
  },
  toolbarButtonToggledFailed: {
    backgroundColor: DARK_RED,
    color: "white",
  },
  infoTable: {
    tableLayout: "fixed",
    width: "100%",
  },
  infoTableKey: {
    width: "25%",
  },
  infoTableValue: {
    wordWrap: "break-word",
    overflowWrap: "break-word",
  },
} satisfies Record<string, CSSProperties>;

export default styles;
