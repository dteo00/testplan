import Box from "@mui/material/Box";
import AssertionGroup from "./AssertionGroup";
import type { Assertion } from "../Common/types";

/** Indent by twelfths of the width. */
const indent = (columns: number) => ({
  width: "100%",
  marginLeft: `calc((100% + 1.5rem) * ${columns} / 12)`,
});

/**
 * Component used to render a large test case when summarize = true
 */

function SummaryBaseAssertion({
  assertion,
  assertionGroupUid,
  displayPath,
  filter,
}: {
  assertion: Assertion;
  assertionGroupUid: string;
  displayPath?: boolean;
  filter?: string[] | null;
}) {
  // Go through categories e.g Category: DEFAULT
  const categories = assertion.entries?.map((category) => {
    let category_description = category.description;

    // Go through assertion types e.g Assertion type: Equal
    let assertions_types = category.entries?.map((assertions_types) => {
      let description = (
        <Box sx={{ ...indent(1), fontSize: "small" }}>
          <strong>{assertions_types.description}</strong>
        </Box>
      );

      // State how many assertions are being displayed e.g 5 of 500
      // Create an AssertionGroup for each grouped type of assertion
      // e.g all result.Equal() in Category: DEFAULT
      let entries = assertions_types.entries?.map((single_assertion_group) => (
        <div key={single_assertion_group.description}>
          <Box sx={indent(1)}>{single_assertion_group.description}</Box>
          <Box sx={indent(2)}>
            <AssertionGroup
              assertionGroupUid={assertionGroupUid}
              entries={single_assertion_group.entries ?? []}
              filter={filter}
              displayPath={displayPath}
            />
          </Box>
        </div>
      ));

      return (
        <div key={assertions_types.description}>
          {description}
          {entries}
        </div>
      );
    });

    return (
      <div key={category.description}>
        <div style={{ fontSize: "small" }}>
          <strong>{category_description}</strong>
        </div>
        {assertions_types}
      </div>
    );
  });
  return <>{categories}</>;
}

export default SummaryBaseAssertion;
