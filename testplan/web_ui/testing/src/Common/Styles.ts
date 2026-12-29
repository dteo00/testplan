/**
 * Common styles.
 */
import type { CSSProperties } from "react";
import _ from "lodash";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faCheck,
  faCheckCircle,
  faForward,
  faInfo,
  faQuestionCircle,
  faTimes,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";

import { RED, GREEN, ORANGE, BLACK } from "./defaults";
import type { StatusCategory } from "./types";

export const statusStyles: Record<
  StatusCategory,
  { color: string; icon: IconDefinition }
> = {
  passed: {
    color: GREEN,
    icon: faCheck,
  },
  failed: {
    color: RED,
    icon: faTimes,
  },
  error: {
    color: RED,
    icon: faTimes,
  },
  skipped: {
    color: ORANGE,
    icon: faForward,
  },
  unstable: {
    color: ORANGE,
    icon: faQuestionCircle,
  },
  xfail: {
    color: ORANGE,
    icon: faTimesCircle,
  },
  xpass: {
    color: ORANGE,
    icon: faCheckCircle,
  },
  unknown: {
    color: BLACK,
    icon: faInfo,
  },
};

export const navStyles = {
  entryName: {
    display: "flex",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: "small",
    fontWeight: 500,
    marginLeft: "3px",
    flex: "auto",
    marginRight: "3px",
    userSelect: "text",
  },
  entryIcons: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    marginLeft: "auto",
  },
  entryIcon: {
    fontSize: "x-small",
    margin: "0em 0.5em 0em 0.5em",
  },
  entryButton: {
    textDecoration: "none",
    position: "relative",
    display: "inline-block",
    boxSizing: "border-box",
    height: "2.4em",
    width: "2.4em",
    cursor: "pointer",
    color: "black",
    padding: "0.7em 0em 0.7em 0em",
    transition: "all 0.3s ease-out 0s",
  },
  inactiveEntryButton: {
    textDecoration: "none",
    position: "relative",
    display: "inline-block",
    boxSizing: "border-box",
    height: "2.4em",
    width: "2.4em",
    cursor: "pointer",
    color: BLACK,
    padding: "0.7em 0em 0.7em 0em",
    transition: "all 0.3s ease-out 0s",
  },
  navTime: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
  },
  statusIcon: {
    display: "inline-flex",
    width: "1rem",
    justifyContent: "center",
    marginRight: "0.3rem",
    alignSelf: "center",
  },
  environmentToggle: {
    padding: "0.65em 0em 0.65em 0em",
  },
  busyEnvironmentToggle: {
    color: "orange",
  },
  badge: {
    opacity: 0.5,
  },
  passedBadge: {
    backgroundColor: GREEN,
  },
  failedBadge: {
    backgroundColor: RED,
  },
  errorBadge: {
    backgroundColor: RED,
  },
  skippedBadge: {
    backgroundColor: ORANGE,
  },
  unstableBadge: {
    backgroundColor: ORANGE,
  },
  xfailBadge: {
    backgroundColor: ORANGE,
  },
  xpassBadge: {
    backgroundColor: ORANGE,
  },
  unknownBadge: {
    backgroundColor: BLACK,
  },
  ..._.mapValues(statusStyles, ({ color }) => ({ color })),
} satisfies Record<string, CSSProperties>;
