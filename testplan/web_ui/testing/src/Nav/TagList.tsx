import React, { Component } from "react";
import Badge from "../Common/Badge";
import { NAV_DEFAULT_COLOR } from "../Common/defaults";
import type { Tags } from "../Common/types";

class TagList extends Component<{ entryName: string; tags: Tags }> {
  render() {
    const { simple = [], ...tags } = this.props.tags;

    const labels = simple.map((tag) => (
      <Badge key={this.props.entryName + tag} style={tagStyle}>
        {tag}
      </Badge>
    ));

    for (let tagKey in tags) {
      for (let tagValue of tags[tagKey]) {
        labels.push(
          <Badge
            key={this.props.entryName + tagKey + tagValue}
            style={tagStyle}
          >
            {tagKey}={tagValue}
          </Badge>
        );
      }
    }

    return <div className="tagList">{labels}</div>;
  }
}

const tagStyle = {
  marginRight: ".4em",
  backgroundColor: NAV_DEFAULT_COLOR,
};

export default TagList;
