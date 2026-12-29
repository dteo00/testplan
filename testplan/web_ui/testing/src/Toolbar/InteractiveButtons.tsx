/**
 * Toolbar buttons used for the interactive report.
 */
import React, { useState, type Dispatch, type SetStateAction } from "react";
import Box from "@mui/material/Box";
import {
  faSync,
  faFastBackward,
  faSave,
  faPlay,
  faHourglass,
  faPowerOff,
} from "@fortawesome/free-solid-svg-icons";
import { format as dateFormat } from "date-fns";
import axios from "axios";

import BorderedTable from "../Common/BorderedTable";
import CheckInput from "../Common/CheckInput";
import FilledButton from "../Common/FilledButton";
import Modal from "../Common/Modal";
import styles from "./navStyles";
import ToolbarIcon from "./ToolbarIcon";

const saveReportUrl = `/api/v1/interactive/report/export`;

/**
 * Render a button to trigger the report state to be reloading.
 *
 * If the reload action is currently in progress, display a spinning icon
 * instead.
 */
export const ReloadButton = (props: {
  reloading: boolean;
  reloadCbk: () => void;
}) => {
  if (props.reloading) {
    return (
      <li key="reload-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-reload"
            sx={styles.toolbarInactive}
            icon={faSync}
            title="Reloading..."
            spin
          />
        </div>
      </li>
    );
  } else {
    return (
      <li key="reload-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-reload"
            icon={faSync}
            title="Reload code"
            onClick={props.reloadCbk}
          />
        </div>
      </li>
    );
  }
};

/**
 * Render a button to trigger the report state to be reset.
 *
 * If the reset action is currently in progress, display an inactive icon
 * instead.
 */
export const ResetButton = (props: {
  resetting: boolean;
  resetStateCbk: () => void;
}) => {
  if (props.resetting) {
    return (
      <li key="reset-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-reset"
            sx={styles.toolbarInactive}
            icon={faFastBackward}
            title="Resetting..."
          />
        </div>
      </li>
    );
  } else {
    return (
      <li key="reset-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-reset"
            icon={faFastBackward}
            title="Reset all MultiTest environments and reports"
            onClick={props.resetStateCbk}
          />
        </div>
      </li>
    );
  }
};

/**
 * Render a button to abort Testpan.
 *
 * If the abort action is currently in progress, display an inactive icon
 * instead.
 */
export const AbortButton = (props: {
  aborting: boolean;
  abortCbk: () => void;
}) => {
  if (props.aborting) {
    return (
      <li key="abort-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-abort"
            sx={styles.toolbarInactive}
            icon={faPowerOff}
            title="Aborting..."
          />
        </div>
      </li>
    );
  } else {
    return (
      <li key="abort-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-abort"
            icon={faPowerOff}
            title="Abort Testplan"
            onClick={props.abortCbk}
          />
        </div>
      </li>
    );
  }
};

/**
 * Render a button to Run all Multitests.
 *
 * If the RunAll action is currently in progress, display an inactive icon
 * instead.
 */
export const RunAllButton = (props: {
  running: boolean;
  runAllCbk: () => void;
  filter?: string | null;
}) => {
  if (props.running) {
    return (
      <li key="runall-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-runall"
            sx={styles.toolbarInactive}
            icon={faHourglass}
            title="Running tests..."
            spin
          />
        </div>
      </li>
    );
  } else {
    const title = props.filter ? "Run filtered tests" : "Run all tests";
    return (
      <li key="runall-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-runall"
            icon={faPlay}
            title={title}
            onClick={props.runAllCbk}
          />
        </div>
      </li>
    );
  }
};

interface ExportRecord {
  uid: string;
  name: string;
  /** Seconds since epoch. */
  time: number;
  message: string;
}

interface ExporterState {
  /** Undefined until loaded. */
  available?: string[];
  history: ExportRecord[];
}

type CheckedExporters = Record<string, boolean>;

const getHistoryTable = (historyExporters: ExportRecord[]) => {
  if (historyExporters.length > 0) {
    const resultList = historyExporters.map((item, i) => {
      let message;
      try {
        new URL(item.message);
        message = (
          <a href={item.message} target="_blank" rel="noopener noreferrer">
            {item.message}
          </a>
        );
      } catch (_) {
        if (item.message.split(".").pop()?.toLowerCase() === "pdf") {
          message = (
            <a
              href={`/api/v1/interactive/report/export/${item.uid}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.message}
            </a>
          );
        } else {
          message = item.message;
        }
      }
      return (
        <tr key={`exporter-${i}`}>
          <td style={{ width: "85px" }}>
            {dateFormat(new Date(item.time * 1000), "HH:mm:ss")}
          </td>
          <td style={{ width: "150px" }}>{item.name}</td>
          <td>{message}</td>
        </tr>
      );
    });

    return (
      <>
        <h5>History:</h5>
        <div style={{ overflowX: "auto" }}>
          <BorderedTable style={styles.infoTable}>
            <tbody>{resultList}</tbody>
          </BorderedTable>
        </div>
      </>
    );
  }

  return null;
};

const spinnerStyle = {
  width: "3rem",
  height: "3rem",
  marginX: "auto",
  border: "0.25em solid",
  borderRightColor: "transparent",
  borderRadius: "50%",
  animation: "spin 0.75s linear infinite",
  "@keyframes spin": {
    to: { transform: "rotate(360deg)" },
  },
};

const checkStyle = {
  minHeight: "1.5rem",
  paddingLeft: "1.5em",
  marginBottom: "0.125rem",
};

const ModalRender = (
  exporterState: ExporterState,
  modalState: { saveButtonDisable: boolean },
  checkedExporters: CheckedExporters,
  setCheckedExporters: Dispatch<SetStateAction<CheckedExporters>>,
  saveReport: () => void
) => {
  if (exporterState.available === undefined) {
    return <Box role="status" aria-label="Loading" sx={spinnerStyle} />;
  }

  if (exporterState.available.length === 0) {
    return <span style={{ color: "red" }}>No exporter available</span>;
  }

  const availableExporters = exporterState.available.map((item, i) => (
    <div style={checkStyle} key={`available-exporters-${i}`}>
      <label>
        <CheckInput
          type="checkbox"
          style={{ float: "left", marginLeft: "-1.5em" }}
          checked={checkedExporters[item]}
          onChange={(e) => {
            setCheckedExporters((prev) => {
              const checked = { ...prev };
              checked[item] = !prev[item];
              return checked;
            });
          }}
        />{" "}
        {item}
      </label>
    </div>
  ));

  return (
    <>
      <h5>
        Select exporters to use
        <span style={{ fontSize: "0.8em" }}>
          (check "Output" section in documentation for how-to set up more
          exporters)
        </span>
        :
      </h5>
      {availableExporters}

      <br />
      <FilledButton
        onClick={saveReport}
        disabled={modalState.saveButtonDisable}
        colour="primary"
      >
        Save
      </FilledButton>
      <hr />
      {getHistoryTable(exporterState.history)}
    </>
  );
};

export const SaveButton = () => {
  const [checkedExporters, setCheckedExporters] = useState<CheckedExporters>(
    {}
  );

  const [exporterState, setExporterState] = useState<ExporterState>({
    available: undefined,
    history: [],
  });

  const [modalState, setModalState] = useState({
    isShow: false,
    saveButtonDisable: false,
  });

  const modalToggle = () => {
    setModalState((prev) => ({
      ...prev,
      isShow: !modalState.isShow,
    }));
  };

  const saveReport = () => {
    const exporters = Object.keys(checkedExporters).filter(
      (name) => checkedExporters[name]
    );

    if (exporters.length > 0) {
      setModalState((prev) => ({
        ...prev,
        saveButtonDisable: true,
      }));
      axios
        .post(saveReportUrl, {
          exporters: exporters,
        })
        .then((res) => {
          setExporterState((prev) => ({
            ...prev,
            history: res.data.history.reverse(),
          }));
          setModalState((prev) => ({
            ...prev,
            saveButtonDisable: false,
          }));
        })
        .catch((err) => {
          console.error(err);
          alert(err);
          setModalState((prev) => ({
            ...prev,
            saveButtonDisable: false,
          }));
        });
    } else {
      alert("Please choose an exporter");
    }
  };

  const showSaveDialog = () => {
    modalToggle();
    axios
      .get(saveReportUrl)
      .then((res) => {
        setExporterState((prev) => ({
          ...prev,
          available: res.data.available,
          history: res.data.history.reverse(),
        }));
      })
      .catch((err) => {
        console.error(err);
        alert(err);
      });
  };

  return (
    <>
      <li key="save-button">
        <div style={styles.buttonsBar}>
          <ToolbarIcon
            key="toolbar-save"
            icon={faSave}
            title="Save report"
            onClick={showSaveDialog}
          />
        </div>
      </li>
      <Modal
        open={modalState.isShow}
        onClose={modalToggle}
        title="Save report"
        size="xl"
      >
        {ModalRender(
          exporterState,
          modalState,
          checkedExporters,
          setCheckedExporters,
          saveReport
        )}
      </Modal>
    </>
  );
};
