import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import {
  library,
  type IconDefinition,
} from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faTimes,
  faInfo,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import Button from "@mui/material/Button";
import Linkify from "linkify-react";
import _ from "lodash";
import { getWorkspacePath } from "../Common/utils";
import type { Assertion } from "../Common/types";

interface AssertionHeaderProps {
  assertion: Assertion;
  uid: string;
  toggleExpand: () => void;
  displayPath?: boolean;
  showStatusIcons?: boolean;
  hideType?: boolean;
}

library.add(faLayerGroup);

const STATUS_ICONS: Record<string, IconDefinition> = {
  false: faTimes,
  true: faCheck,
  undefined: faInfo,
};

/**
 * Header component of an assertion.
 */
function AssertionHeader({
  assertion,
  displayPath,
  uid,
  toggleExpand,
  showStatusIcons,
  hideType,
}: AssertionHeaderProps) {
  const headerColor =
    assertion.passed === undefined
      ? "#000000"
      : assertion.passed
      ? "#28a745"
      : "#dc3545";

  const timeInfoArray = assertion.timeInfoArray || [];
  let component =
    _.isEmpty(assertion.utc_time) &&
    !_.isNumber(assertion.timestamp) &&
    !assertion.inGroup ? (
      <span style={styles.alignRight}>
        <FontAwesomeIcon // Should be a nested assertion group
          size="sm"
          key="faLayerGroup"
          icon="layer-group"
          style={styles.icon}
        />
      </span>
    ) : timeInfoArray.length === 0 ? (
      <span style={styles.alignRight}></span>
    ) : (
      <>
        <Tooltip placement="bottom" title="Time elapsed since last assertion">
          <span onClick={toggleExpand} style={{ ...styles.timeInfo, order: 3 }}>
            {timeInfoArray[2]}
          </span>
        </Tooltip>
        <span onClick={toggleExpand} style={{ cursor: "pointer", order: 2 }}>
          &nbsp;&nbsp;
        </span>
        <Tooltip placement="bottom" title="Assertion start time">
          <span onClick={toggleExpand} style={{ ...styles.timeInfo, order: 1 }}>
            {timeInfoArray[1]}
          </span>
        </Tooltip>
        <span style={{ order: 5 }}>&nbsp;&nbsp;</span>
      </>
    );

  const path = getPath(assertion);
  const pathButton = path ? (
    <>
      <Button
        sx={styles.pathButton}
        onClick={() => {
          navigator.clipboard.writeText(path);
        }}
      >
        <Tooltip placement="top" title={path} slotProps={wideTooltip}>
          <span style={{ color: headerColor }}>{renderPath(path)}</span>
        </Tooltip>
      </Button>
      <br></br>
    </>
  ) : null;

  const oneLiner = assertion.code_context ? (
    <Tooltip
      placement="top"
      title={assertion.code_context}
      slotProps={wideTooltip}
    >
      <span style={styles.oneLiner}>{assertion.code_context}</span>
    </Tooltip>
  ) : null;

  const codeContext = displayPath ? (
    <div style={styles.codeContext}>
      <span>
        {pathButton}
        {oneLiner}
      </span>
    </div>
  ) : null;

  const description = assertion.description ? (
    assertion.type === "Log" ? (
      <Linkify
        options={{
          target: "_blank",
          validate: {
            url: (value: string) => /^https?:\/\//.test(value),
          },
        }}
      >
        {assertion.description}
      </Linkify>
    ) : (
      assertion.description + " "
    )
  ) : (
    ""
  );

  const statusIcon = showStatusIcons ? (
    <span style={styles.statusIcon}>
      <FontAwesomeIcon
        title={assertion.passed ? "passed" : "failed"}
        size="sm"
        icon={STATUS_ICONS[String(assertion.passed)]}
        style={styles.icon}
      />
    </span>
  ) : null;

  return (
    <Box
      sx={{
        fontSize: "small",
        lineHeight: 1.75,
        borderBottom: "1px solid",
        color: headerColor,
      }}
    >
      <div style={{ display: "flex" }}>
        <span
          onClick={toggleExpand}
          style={{
            cursor: "pointer",
            order: 4,
            flexGrow: 4,
            padding: ".125rem 0.75rem",
            display: "flex",
            alignItems: "center",
            ...assertion.custom_style,
          }}
        >
          {statusIcon}
          <span style={{ fontWeight: "bold" }}>{description}</span>
          {!hideType ? <span>({assertion.type})</span> : null}
        </span>
        {component}
        {codeContext}
        {/*
          TODO will be implemented when complete permalink feature
          linkIcon
        */}
      </div>
    </Box>
  );
}

const renderPath = (path: string) => (
  <>
    <span style={styles.icon}>
      <i className="fa fa-copy fa-s"></i>
    </span>
    <div style={styles.path}>
      <span style={{ unicodeBidi: "plaintext" }}>{getWorkspacePath(path)}</span>
    </div>
  </>
);

const getPath = (assertion: Assertion) => {
  if (assertion.file_path && assertion.line_no) {
    return assertion.file_path + ":" + assertion.line_no;
  }
  return null;
};

const wideTooltip = { tooltip: { sx: { maxWidth: "400px" } } };

const clippedLine = {
  float: "right",
  maxWidth: "400px",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  textTransform: "none",
} as const;

const styles = {
  alignRight: {
    float: "right",
  },

  timeInfo: {
    display: "inline-flex",
    alignItems: "center",
    padding: "2px 0px",
    cursor: "pointer",
  },

  path: {
    ...clippedLine,
    direction: "rtl",
  },

  oneLiner: clippedLine,

  pathButton: {
    padding: "0px",
    fontFamily: "inherit",
    fontSize: "inherit",
    lineHeight: "0.8rem",
    letterSpacing: "normal",
  },

  codeContext: {
    order: 6,
    display: "flex",
    alignItems: "center",
    marginLeft: "10px",
    padding: "2px 0px",
    textAlign: "right",
    whiteSpace: "pre-wrap",
    fontFamily: "monospace",
    opacity: 0.8,
    lineHeight: "0.8rem",
  },

  icon: {
    margin: "0rem .25rem 0rem 0rem",
  },

  statusIcon: {
    display: "inline-flex",
    width: "1rem",
    justifyContent: "center",
  },
} as const;

export default AssertionHeader;
