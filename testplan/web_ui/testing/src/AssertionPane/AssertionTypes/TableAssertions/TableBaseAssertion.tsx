import React from "react";
import Box from "@mui/material/Box";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-balham.css";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import { LicenseManager } from "ag-grid-enterprise";
import type { ColDef } from "ag-grid-community";
import { processCellForClipboard } from "./tableAssertionUtils";

const REACT_APP_AG_GRID_LICENSE = import.meta.env.REACT_APP_AG_GRID_LICENSE;
if (REACT_APP_AG_GRID_LICENSE) {
  LicenseManager.setLicenseKey(REACT_APP_AG_GRID_LICENSE);
}

/**
 * Base assertion that are used to render table-like data.
 */
export default function TableBaseAssertion(props: {
  preText?: React.ReactNode;
  columns: ColDef[];
  rows: object[];
}) {
  // table header + margin + column height * columns
  let height =
    35 + 16 + (props.rows.length > 10 ? 280 : props.rows.length * 28);

  return (
    <>
      <div style={{ paddingBottom: ".5rem" }}>{props.preText}</div>
      <Box
        className="ag-theme-balham"
        sx={styles.grid}
        style={{ height: `${height}px`, width: "99.9%" }}
      >
        <AgGridReact
          suppressColumnVirtualisation={true}
          columnDefs={props.columns}
          rowData={props.rows}
          defaultColDef={{
            sortable: true,
            filter: true,
            resizable: true,
            enableRowGroup: true,
            enablePivot: true,
          }}
          enableRangeSelection={true}
          processCellForClipboard={processCellForClipboard}
        />
      </Box>
    </>
  );
}

const styles = {
  grid: {
    overflow: "hidden",
    resize: "vertical",
    paddingBottom: "1rem",
    minHeight: "163px",
    "& .ignored-column": {
      fontStyle: "italic",
    },
  },
};
