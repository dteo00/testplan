import React, { Component, type ReactNode } from "react";
import { LIGHT_GREY, MIN_COLUMN_WIDTH } from "../Common/defaults";

/**
 * Vertical column for navigation bar.
 */

interface ColumnProps {
  width: string;
  handleColumnResizing: (width: string) => void;
  children?: ReactNode;
}

class Column extends Component<ColumnProps> {
  constructor(props: ColumnProps) {
    super(props);
    this.mouseDown = this.mouseDown.bind(this);
    this.mouseMove = this.mouseMove.bind(this);
    this.mouseUp = this.mouseUp.bind(this);
  }

  mouseDown() {
    document.addEventListener("mousemove", this.mouseMove, false);
    document.addEventListener("mouseup", this.mouseUp, false);
  }

  mouseMove(event: MouseEvent) {
    event.stopPropagation();
    if (event.clientX < MIN_COLUMN_WIDTH) {
      return;
    } else {
      this.props.handleColumnResizing(`${event.clientX}px`);
    }
  }

  mouseUp() {
    document.removeEventListener("mousemove", this.mouseMove);
    document.removeEventListener("mouseup", this.mouseUp);
  }

  render() {
    return (
      <div style={{ display: "flex" }}>
        <div style={{ ...styles.column, width: this.props.width }}>
          {this.props.children}
        </div>
        <div
          style={{ ...styles.column, ...styles.rightColumn }}
          onMouseDown={this.mouseDown}
        >
          <div style={styles.splitter} />
        </div>
      </div>
    );
  }
}

const styles = {
  column: {
    border: "none",
    backgroundColor: LIGHT_GREY,
    boxShadow:
      "0px 2px 5px 0px rgba(0, 0, 0, 0.26), " +
      "0px 2px 10px 0px rgba(0, 0, 0, 0.16)",
    display: "inline-block",
    zIndex: 200,
  },
  rightColumn: {
    flex: 1,
    width: "3px",
    backgroundColor: "transparent",
    boxShadow: "none",
    cursor: "w-resize",
    marginLeft: "2px",
  },
  splitter: {
    top: "0",
    left: "1px",
    width: "1px",
    cursor: "w-resize",
    zIndex: 300,
  },
};

export default Column;
