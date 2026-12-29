import React from "react";
import { RED, ORANGE, BLACK, LOG_TYPE } from "../Common/defaults";
import type { ReportLog } from "../Common/types";

function getLogColor(logType: string) {
  switch (logType) {
    case LOG_TYPE.error:
      return RED;
    case LOG_TYPE.warning:
      return ORANGE;
    default:
      return BLACK;
  }
}

const LogGroup = (props: { logs?: ReportLog[] }) => {
  if (props.logs && props.logs.length !== 0) {
    const logInfos = props.logs.map((element) => {
      return (
        <div key={element.uid}>
          <pre style={{ color: getLogColor(element.levelname) }}>
            {element.message}
          </pre>
        </div>
      );
    });
    return <div className="LogGroup">{logInfos}</div>;
  } else {
    return null;
  }
};

export default LogGroup;
