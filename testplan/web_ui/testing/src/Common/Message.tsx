import React, { Component } from "react";

import { MEDIUM_GREY } from "./defaults";

/**
 * Displayed a message in the center of the container.
 */
class Message extends Component<{
  message?: string | null;
  tag?: keyof JSX.IntrinsicElements;
}> {
  render() {
    const Tag = this.props.tag || "h1";
    return <Tag style={messageStyle}>{this.props.message}</Tag>;
  }
}

const messageStyle = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  flex: 1,
  color: MEDIUM_GREY,
} as const;

export default Message;
