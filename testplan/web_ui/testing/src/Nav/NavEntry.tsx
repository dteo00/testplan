import React from "react";
import { useAtomValue } from "jotai";

import {
  CATEGORY_ICONS,
  STATUS_CATEGORY,
  NAV_ENTRY_TOOLTIPS,
} from "../Common/defaults";
import Badge from "../Common/Badge";
import { navStyles } from "../Common/Styles";
import type { Status } from "../Common/types";
import { generateNavTimeInfo, GetStatusIcon } from "./navUtils";
import { showStatusIconsPreference } from "../UserSettings/UserSettings";

export interface NavEntryProps {
  name: string;
  description?: string | null;
  status: Status;
  /** Entry category */
  type?: string;
  /** Number of passing testcases entry has */
  caseCountPassed?: number;
  /** Number of unstable (xpass + xfail + skipped) testcases entry has */
  caseCountUnstable?: number;
  /** Number of failing testcases entry has */
  caseCountFailed?: number;
  /** Times in milliseconds */
  setupTime?: number | null;
  executionTime?: number | null;
  teardownTime?: number | null;
  /** If to display execution time */
  displayTime?: boolean;
}

/**
 * Display NavEntry information:
 *   * name.
 *   * case count (passed/failed).
 *   * type (displayed in badge).
 */
const NavEntry = (props: NavEntryProps) => {
  const badgeStyle = `${STATUS_CATEGORY[props.status]}Badge` as const;
  const navTimeInfo = props.displayTime
    ? generateNavTimeInfo(
        props.setupTime,
        props.teardownTime,
        props.executionTime
      )
    : null;
  const statusIcon = useAtomValue(showStatusIconsPreference)
    ? GetStatusIcon(props.status)
    : null;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: "1.5em",
        userSelect: "none",
      }}
    >
      <Badge
        style={{
          ...navStyles.entryIcon,
          ...navStyles[badgeStyle],
          ...navStyles.badge,
        }}
        title={props.type}
        pill
      >
        {props.type && CATEGORY_ICONS[props.type]}
      </Badge>
      <div
        style={{
          ...navStyles.entryName,
          ...navStyles[STATUS_CATEGORY[props.status]],
        }}
        title={`${props.description || props.name} - ${props.status}`}
      >
        {statusIcon}
        {props.name}
      </div>
      <div style={navStyles.entryIcons}>
        <span
          style={{
            ...navStyles.entryIcon,
            ...navStyles[STATUS_CATEGORY[props.status]],
            ...navStyles.navTime,
          }}
        >
          {navTimeInfo}
        </span>
        <span
          style={navStyles.entryIcon}
          title={NAV_ENTRY_TOOLTIPS.testcaseCounter}
        >
          <span style={navStyles.passed}>{props.caseCountPassed}</span>/
          <span style={navStyles.unstable}>{props.caseCountUnstable}</span>/
          <span style={navStyles.failed}>{props.caseCountFailed}</span>
        </span>
      </div>
    </div>
  );
};

export default NavEntry;
