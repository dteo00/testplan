import React, { useState } from "react";
import axios from "axios";
import _ from "lodash";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";

import DictCellRenderer, {
  type DictCellRendererProps,
} from "./DictCellRenderer";
import type { DictCell } from "./dictAssertionUtils";
import { defaultFixSpec, type FixTag } from "./../../../Common/defaults";

library.add(faInfoCircle);

/**
 * Custom cell renderer component used by FixLog and FixMatch assertions.
 *
 * It renders the cells with the following content:
 *
 * {icon} {mainText} {subText}
 *
 * Where:
 *  - icon is an info logo for FIX keys,
 *  - mainText is the main data of the cell, it can be a key or a value,
 *  - subText is the type of the value in subscript and
 */
export default function FixCellRenderer(props: DictCellRendererProps) {
  if (!props.data) {
    return null;
  }

  const colField = props.colDef?.field;
  const tagInfo = defaultFixSpec.tags[String(props.data.key.value)];
  let toolTipComp = null;

  if (tagInfo) {
    if (colField === "key") {
      toolTipComp = (
        <FixTagTooltip names={tagInfo.names} descr={tagInfo.descr} />
      );
    } else if (tagInfo.enum_type) {
      if (colField === "value" && props.data.value) {
        toolTipComp = (
          <FixTagValueTooltip
            num={tagInfo.num}
            value={props.data.value.value}
          />
        );
      } else if (colField === "expected" && props.data.expected) {
        toolTipComp = (
          <FixTagValueTooltip
            num={tagInfo.num}
            value={props.data.expected.value}
          />
        );
      }
    }
  }

  return (
    <>
      <DictCellRenderer
        data={props.data}
        value={props.value}
        colDef={props.colDef}
        tooltip={toolTipComp}
      />
    </>
  );
}

/**
 * Render a tooltip of a fix tag number.
 */
export const FixTagTooltip = (props: Pick<FixTag, "names" | "descr">) => {
  if (_.isEmpty(props.names) && _.isEmpty(props.descr)) {
    return null;
  }

  return (
    <>
      {props.names ? (
        <span style={{ fontWeight: "bold" }}>{props.names.join(" ")}</span>
      ) : null}
      {props.descr ? (
        <>
          <br />
          <span>{props.descr}</span>
        </>
      ) : null}
    </>
  );
};

/**
 * Render a tooltip of a fix tag value.
 */
export const FixTagValueTooltip = (props: {
  num: FixTag["num"];
  value: DictCell["value"];
}) => {
  const [content, setContent] = useState<{
    text?: string;
    failed?: boolean;
  } | null>(null);

  if (content === null) {
    axios
      .get<{ value: string; descr?: string; short_descr?: string }[]>(
        `/api/v1/metadata/fix-spec/tags/${props.num}/enum-vals`
      )
      .then((response) => {
        const enum_vals = response.data;
        for (let i = 0; i < enum_vals.length; i++) {
          if (enum_vals[i].value === String(props.value)) {
            setContent({
              text: enum_vals[i].descr || enum_vals[i].short_descr,
            });
            return;
          }
        }
        setContent({
          text: "(No description)",
        });
      })
      .catch((err) => {
        setContent({
          text: "Failed to load description",
          failed: true,
        });
      });
    return <span style={{ fontStyle: "italic" }}>{"Loading..."}</span>;
  } else {
    return (
      <span style={content.failed ? { fontStyle: "italic" } : undefined}>
        {content.text}
      </span>
    );
  }
};
