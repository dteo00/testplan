import React, { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Linkify from "linkify-react";

import BorderedTable from "../Common/BorderedTable";
import CheckInput from "../Common/CheckInput";
import FilledButton from "../Common/FilledButton";
import Modal from "../Common/Modal";
import FilterBox from "../Toolbar/FilterBox";
import {
  STATUS_CATEGORY,
  EXPAND_STATUS,
  VIEW_TYPE,
  FILTER_STATUS_GROUPS,
  FILTER_STATUSES,
} from "../Common/defaults";
import type { ExpandStatus, ViewType } from "../Common/defaults";
import type { Status, TestplanReport } from "../Common/types";
import { timeToTimestamp } from "../Common/utils";
import type { NavFilter } from "../Report/reportFilter";

import { library } from "@fortawesome/fontawesome-svg-core";

import {
  faInfo,
  faBook,
  faPrint,
  faFilter,
  faTasks,
  faTags,
  faBars,
  faQuestionCircle,
  faAngleDoubleDown,
  faAngleDoubleUp,
  faAngleDown,
  faChartLine,
  faChartBar,
} from "@fortawesome/free-solid-svg-icons";

import styles from "./navStyles";
import ToolbarDropdown, {
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
} from "./ToolbarDropdown";
import ToolbarIcon from "./ToolbarIcon";
import {
  displayPathPreference,
  displayTimeInfoPreference,
  timeInfoUTCPreference,
  hideEmptyTestcasesPreference,
  hideSkippedTestcasesPreference,
  useTreeViewPreference,
  showStatusIconsPreference,
  mergeMultitestPartsPreference,
} from "../UserSettings/UserSettings";
import { useAtom, useAtomValue } from "jotai";

library.add(
  faInfo,
  faBook,
  faPrint,
  faFilter,
  faTasks,
  faTags,
  faBars,
  faQuestionCircle,
  faAngleDoubleDown,
  faAngleDoubleUp,
  faAngleDown,
  faChartLine,
  faChartBar
);

interface ToolbarProps {
  /** Testplan report's status */
  status?: Status | null;
  /** Report object to display information */
  report?: TestplanReport | null;
  filterBoxWidth: string;
  filterText?: string | null;
  /** Additional buttons added to toolbar */
  extraButtons?: ReactNode;
  /** Function to handle filter changing in the Filter box */
  updateFilterFunc: (statuses: Status[]) => void;
  /** Function to handle toggle of displaying tags in the navbar */
  updateTagsDisplayFunc: (displayTags: boolean) => void;
  /** Function to handle expressions entered into the Filter box */
  handleNavFilter: (filter: NavFilter) => void;
  /** The global expand status */
  expandStatus: ExpandStatus;
  /** Function to handle global expand changing in the toolbar */
  updateExpandStatusFunc: (status: ExpandStatus) => void;
  /** Current panel view type */
  current_pannel?: ViewType;
  /** Function to handle panel view switching */
  switchPanelViewFunc?: (view: ViewType) => void;
  /** Function to handle extended search navigation, receives array of UIDs */
  onExtendedSearchNavigate?: (uids: string[]) => void;
}

const ToolbarExpandButtons = ({
  expandStatus,
  updateExpandStatusFunc,
  status,
}: Pick<
  ToolbarProps,
  "expandStatus" | "updateExpandStatusFunc" | "status"
>) => {
  const toggleExpand = () => {
    if (expandStatus === EXPAND_STATUS.EXPAND) {
      updateExpandStatusFunc(EXPAND_STATUS.DEFAULT);
    } else {
      updateExpandStatusFunc(EXPAND_STATUS.EXPAND);
    }
  };

  const toggleCollapse = () => {
    if (expandStatus === EXPAND_STATUS.COLLAPSE) {
      updateExpandStatusFunc(EXPAND_STATUS.DEFAULT);
    } else {
      updateExpandStatusFunc(EXPAND_STATUS.COLLAPSE);
    }
  };

  return (
    <>
      <li key="expand-icon-item">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="expand-icon"
            sx={
              expandStatus === EXPAND_STATUS.EXPAND
                ? getToggledButtonStyle(status)
                : undefined
            }
            icon="angle-double-down"
            onClick={toggleExpand}
            title="Expand all assertions"
          />
        </div>
      </li>
      <li key="collapse-icon-item">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="collapse-icon"
            sx={
              expandStatus === EXPAND_STATUS.COLLAPSE
                ? getToggledButtonStyle(status)
                : undefined
            }
            icon="angle-double-up"
            onClick={toggleCollapse}
            title="Collapse all assertions"
          />
        </div>
      </li>
    </>
  );
};

const PanelSwitchIconMap: Record<ViewType, "chart-bar" | "chart-line"> = {
  [VIEW_TYPE.ASSERTION]: "chart-bar",
  [VIEW_TYPE.RESOURCE]: "chart-line",
};

const PanelViewSwitch = ({
  panel_types,
  switchPanelViewFunc,
}: {
  panel_types: ViewType;
  switchPanelViewFunc: (view: ViewType) => void;
}) => {
  const onClickFunc = () => {
    const nextType =
      panel_types === VIEW_TYPE.ASSERTION
        ? VIEW_TYPE.RESOURCE
        : VIEW_TYPE.ASSERTION;
    switchPanelViewFunc(nextType);
  };

  return (
    <>
      <li key="panel-swicth-icon-item">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="panel-switch-icon"
            icon={PanelSwitchIconMap[panel_types]}
            onClick={onClickFunc}
            title="Switch Panel View"
          />
        </div>
      </li>
    </>
  );
};

type Preference = typeof displayPathPreference;

const UserPreferenceCheckbox = ({
  children,
  preferenceAtom,
  title,
}: {
  children: ReactNode;
  preferenceAtom: Preference;
  title?: string;
}) => {
  const [preference, setPreference] = useAtom(preferenceAtom);
  return (
    <DropdownItem>
      <label style={styles.filterLabel} title={title}>
        <CheckInput
          type="checkbox"
          checked={preference}
          onChange={() => setPreference(!preference)}
        />{" "}
        {children}
      </label>
    </DropdownItem>
  );
};

const UserPreferenceRadio = ({
  children,
  preferenceAtom,
  name,
  value,
}: {
  children: ReactNode;
  preferenceAtom: Preference;
  name: string;
  value: boolean;
}) => {
  const [preference, setPreference] = useAtom(preferenceAtom);
  return (
    <DropdownItem>
      <label style={{ ...styles.filterLabel, ...styles.filterLabel_indent1 }}>
        <CheckInput
          type="radio"
          name={name}
          value={String(value)}
          checked={value === preference}
          onChange={() => setPreference(value)}
        />{" "}
        {children}
      </label>
    </DropdownItem>
  );
};

const TimeInfoRadioButtons = ({ enabled }: { enabled: boolean }) =>
  enabled ? (
    <>
      <UserPreferenceRadio
        preferenceAtom={timeInfoUTCPreference}
        name="timezone"
        value={true}
      >
        UTC time
      </UserPreferenceRadio>
      <UserPreferenceRadio
        preferenceAtom={timeInfoUTCPreference}
        name="timezone"
        value={false}
      >
        Server time
      </UserPreferenceRadio>
    </>
  ) : null;

const ToolbarPreferencesButton = () => {
  return (
    <ToolbarDropdown icon="tasks" title="Preferences" alignEnd>
      <DropdownHeader>Display preferences</DropdownHeader>
      <UserPreferenceCheckbox preferenceAtom={displayTimeInfoPreference}>
        Display time information
      </UserPreferenceCheckbox>
      <TimeInfoRadioButtons enabled={useAtomValue(displayTimeInfoPreference)} />
      <UserPreferenceCheckbox
        preferenceAtom={displayPathPreference}
        title="You need to specify --code command line argument to use this function."
      >
        Display file path and code context
      </UserPreferenceCheckbox>
      <UserPreferenceCheckbox preferenceAtom={showStatusIconsPreference}>
        Show status icons
      </UserPreferenceCheckbox>
      <DropdownDivider />
      <DropdownHeader>Navigation preferences</DropdownHeader>
      <UserPreferenceCheckbox preferenceAtom={useTreeViewPreference}>
        Treeview navigation
      </UserPreferenceCheckbox>
      <UserPreferenceCheckbox preferenceAtom={hideEmptyTestcasesPreference}>
        Hide empty testcases
      </UserPreferenceCheckbox>
      <UserPreferenceCheckbox preferenceAtom={hideSkippedTestcasesPreference}>
        Hide skipped testcases
      </UserPreferenceCheckbox>
      <UserPreferenceCheckbox preferenceAtom={mergeMultitestPartsPreference}>
        Merge multitest parts
      </UserPreferenceCheckbox>
    </ToolbarDropdown>
  );
};

const ToolbarFilterButton = ({
  updateFilterFunc,
}: {
  updateFilterFunc: (statuses: Status[]) => void;
}) => {
  const [selectedStatuses, setSelectedStatuses] = useState(
    () => new Set<Status>(FILTER_STATUSES)
  );

  const allSelected = selectedStatuses.size === FILTER_STATUSES.length;

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedStatuses(new Set());
      updateFilterFunc([]);
    } else {
      setSelectedStatuses(new Set(FILTER_STATUSES));
      updateFilterFunc([...FILTER_STATUSES]);
    }
  };

  const toggleStatus = (status: Status) => {
    const next = new Set(selectedStatuses);
    if (next.has(status)) {
      next.delete(status);
    } else {
      next.add(status);
    }
    setSelectedStatuses(next);
    updateFilterFunc([...next]);
  };

  return (
    <ToolbarDropdown icon="filter" title="Choose filter">
      <DropdownHeader>Filter by status</DropdownHeader>
      <DropdownItem>
        <label style={styles.filterLabel}>
          <CheckInput
            type="checkbox"
            checked={allSelected}
            onChange={toggleSelectAll}
          />{" "}
          {allSelected ? "Unselect all" : "Select all"}
        </label>
      </DropdownItem>
      <DropdownDivider />
      {FILTER_STATUS_GROUPS.map((group, groupIdx) => {
        const allGroupSelected = group.statuses.every((s) =>
          selectedStatuses.has(s)
        );
        const toggleGroup = () => {
          const next = new Set(selectedStatuses);
          if (allGroupSelected) {
            group.statuses.forEach((s) => next.delete(s));
          } else {
            group.statuses.forEach((s) => next.add(s));
          }
          setSelectedStatuses(next);
          updateFilterFunc([...next]);
        };
        return (
          <React.Fragment key={group.label}>
            <DropdownItem>
              <label
                style={{ ...styles.filterLabel, ...styles[group.colorStyle] }}
              >
                <CheckInput
                  type="checkbox"
                  checked={allGroupSelected}
                  onChange={toggleGroup}
                />{" "}
                {group.label}
              </label>
            </DropdownItem>
            {group.statuses.length > 1 &&
              group.statuses.map((status) => (
                <DropdownItem key={status}>
                  <label
                    style={{
                      ...styles.filterLabel,
                      ...styles.filterLabel_indent2,
                    }}
                  >
                    <CheckInput
                      type="checkbox"
                      checked={selectedStatuses.has(status)}
                      onChange={() => toggleStatus(status)}
                    />{" "}
                    {status}
                  </label>
                </DropdownItem>
              ))}
            {groupIdx < FILTER_STATUS_GROUPS.length - 1 && <DropdownDivider />}
          </React.Fragment>
        );
      })}
    </ToolbarDropdown>
  );
};

const ToolbarTagsButton = ({
  status,
  updateTagsDisplayFunc,
}: Pick<ToolbarProps, "status" | "updateTagsDisplayFunc">) => {
  const [displayTags, setDisplayTags] = useState(false);

  const toggleTagsDisplay = () => {
    updateTagsDisplayFunc(!displayTags);
    setDisplayTags(!displayTags);
  };

  const toolbarButtonStyle = displayTags
    ? getToggledButtonStyle(status)
    : undefined;
  const iconTooltip = displayTags ? "Hide tags" : "Display tags";

  return (
    <li>
      <div style={styles.buttonsBar}>
        <ToolbarIcon
          key="toolbar-tags"
          sx={toolbarButtonStyle}
          icon="tags"
          title={iconTooltip}
          onClick={toggleTagsDisplay}
        />
      </div>
    </li>
  );
};

/**
 * create an info button for the toolbar which show the info modal when pressed
 */
const ToolbarInfoButton = ({ report }: Pick<ToolbarProps, "report">) => {
  const [infoModal, seteInfoModal] = useState(false);

  const toggleInfoOnClick = () => {
    seteInfoModal(!infoModal);
  };

  return (
    <>
      <li>
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-info"
            icon="info"
            title="Info"
            onClick={toggleInfoOnClick}
          />
        </div>
      </li>
      <Modal
        open={infoModal}
        onClose={toggleInfoOnClick}
        title="Information"
        size="lg"
        footer={
          <FilledButton colour="light" onClick={toggleInfoOnClick}>
            Close
          </FilledButton>
        }
      >
        {getInfoTable(report)}
      </Modal>
    </>
  );
};

const ToolbarFilterBox = ({
  filterBoxWidth,
  filterText,
  handleNavFilter,
  report,
  onExtendedSearchNavigate,
}: Pick<
  ToolbarProps,
  | "filterBoxWidth"
  | "filterText"
  | "handleNavFilter"
  | "report"
  | "onExtendedSearchNavigate"
>) => {
  return (
    <div
      style={{
        ...styles.filterBox,
        width: filterBoxWidth,
      }}
    >
      <FilterBox
        handleNavFilter={handleNavFilter}
        filterText={filterText}
        report={report}
        onExtendedSearchNavigate={onExtendedSearchNavigate}
      />
    </div>
  );
};

const navbarStyle = {
  position: "relative",
  display: "flex",
  alignItems: "center",
};

const buttonsStyle = {
  display: "none",
  flexGrow: 1,
  alignItems: "center",
  "@media (min-width: 768px)": {
    display: "flex",
  },
};

const buttonListStyle = {
  display: "flex",
  margin: "0 0 0 auto",
  padding: 0,
  listStyle: "none",
};

/**
 * Toolbar component, contains the toolbar buttons & Filter box.
 */
const Toolbar = (props: ToolbarProps) => {
  const toolbarStyle = getToolbarStyle(props.status);

  const panelViewSwitch =
    props.switchPanelViewFunc && props.current_pannel ? (
      <PanelViewSwitch
        panel_types={props.current_pannel}
        switchPanelViewFunc={props.switchPanelViewFunc}
      />
    ) : null;

  return (
    <Box component="nav" sx={navbarStyle}>
      <ToolbarFilterBox
        filterBoxWidth={props.filterBoxWidth}
        handleNavFilter={props.handleNavFilter}
        filterText={props.filterText}
        report={props.report}
        onExtendedSearchNavigate={props.onExtendedSearchNavigate}
      />
      <Box sx={buttonsStyle} style={toolbarStyle}>
        <ul style={buttonListStyle}>
          {panelViewSwitch}
          <ToolbarExpandButtons
            expandStatus={props.expandStatus}
            updateExpandStatusFunc={props.updateExpandStatusFunc}
            status={props.status}
          />
          {props.extraButtons}
          <ToolbarPreferencesButton />
          <ToolbarFilterButton updateFilterFunc={props.updateFilterFunc} />
          <ToolbarTagsButton
            status={props.status}
            updateTagsDisplayFunc={props.updateTagsDisplayFunc}
          />
          <ToolbarInfoButton report={props.report} />
          <li>
            <div style={styles.buttonsBar}>
              <ToolbarIcon
                key="toolbar-print"
                icon="print"
                title="Print page"
                onClick={window.print}
              />
            </div>
          </li>
          <li>
            <a
              href="http://testplan.readthedocs.io"
              rel="noopener noreferrer"
              target="_blank"
              style={styles.buttonsBar}
            >
              <ToolbarIcon
                key="toolbar-document"
                icon="book"
                title="Documentation"
              />
            </a>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

/**
 * Get the current toolbar style based on the testplan status.
 */
const getToolbarStyle = (status?: Status | null) => {
  switch (status && STATUS_CATEGORY[status]) {
    case "passed":
      return styles.toolbarPassed;
    case "failed":
    case "error":
      return styles.toolbarFailed;
    case "unstable":
    case "xfail":
    case "xpass":
      return styles.toolbarUnstable;
    default:
      return styles.toolbarUnknown;
  }
};

/**
 * Get the current toggled toolbar button style in based on the testplan status.
 */
const getToggledButtonStyle = (status?: Status | null) => {
  switch (status && STATUS_CATEGORY[status]) {
    case "passed":
      return styles.toolbarButtonToggledPassed;
    case "failed":
    case "error":
      return styles.toolbarButtonToggledFailed;
    case "unstable":
    case "xfail":
    case "xpass":
      return styles.toolbarButtonToggledUnstable;
    default:
      return styles.toolbarButtonToggledUnknown;
  }
};

/**
 * Get the metadata from the report and render it as a table.
 */
const getInfoTable = (report?: TestplanReport | null) => {
  if (!report || !report.information) {
    return "No information to display.";
  }
  const infoList = report.information.map((item, i) => {
    const linkifyIgnore = [
      "user",
      "command_line_string",
      "python_version",
      "hostname",
      "runpath",
      "start",
      "end",
    ];

    let cell;
    if (!linkifyIgnore.includes(item[0])) {
      cell = (
        <Linkify as="div" options={{ target: "_blank" }}>
          {item[1]}
        </Linkify>
      );
    } else {
      cell = item[1];
    }

    return (
      <tr key={i}>
        <td style={styles.infoTableKey}>{item[0]}</td>
        <td style={styles.infoTableValue}>{cell}</td>
      </tr>
    );
  });

  const lastRun = report.timer?.run?.at(-1);
  if (lastRun) {
    const start = timeToTimestamp(lastRun.start);
    const end = timeToTimestamp(lastRun.end);

    if (start) {
      infoList.push(
        <tr key="start">
          <td>start</td>
          <td>{new Date(start).toISOString()}</td>
        </tr>
      );
    }

    if (end) {
      infoList.push(
        <tr key="end">
          <td>end</td>
          <td>{new Date(end).toISOString()}</td>
        </tr>
      );
    }
  }
  return (
    <div style={{ overflowX: "auto" }}>
      <BorderedTable style={styles.infoTable}>
        <tbody>{infoList}</tbody>
      </BorderedTable>
    </div>
  );
};

export default Toolbar;
export { getToggledButtonStyle };
