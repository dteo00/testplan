import React, { Fragment } from "react";
import Box from "@mui/material/Box";

import { prepareBasicContent, type BasicData } from "./basicAssertionUtils";

/**
 * Component used to render basic, text based assertions (e.g.: basic
 * comparisons, regex matches, etc). It is designed to render the following
 * grid:
 *  _______________________________
 * | preTitle                      |
 * |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|
 * | preContent                    |
 * |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|
 * | leftTitle     | rightTitle    |
 * |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|
 * | leftContent   | rightContent  |
 * |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|
 * | postTitle                     |
 * |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|
 * | postContent                   |
 * |_______________________________|
 *
 * basicAssertionUtils' {@link prepareBasicContent} function is called to fetch
 * the data to be displayed. It returns an object that fills the aforementioned
 * grid with data.
 */
function BasicAssertion({ assertion }: { assertion: BasicData }) {
  const {
    preTitle,
    preContent,
    leftTitle,
    rightTitle,
    leftContent,
    rightContent,
    postTitle,
    postContent,
  } = prepareBasicContent(assertion);

  return (
    <Fragment>
      <div>
        <strong>{preTitle}</strong>
      </div>
      <Box sx={styles.content}>{preContent}</Box>
      <Box sx={styles.row}>
        <Box sx={styles.half}>
          <strong>{leftTitle}</strong>
        </Box>
        <Box sx={styles.half}>
          <strong>{rightTitle}</strong>
        </Box>
      </Box>
      <Box sx={styles.row}>
        <Box sx={[styles.half, styles.content]}>
          <span>{leftContent}</span>
        </Box>
        <Box sx={[styles.half, styles.content]}>
          <span>{rightContent}</span>
        </Box>
      </Box>
      <div>
        <strong>{postTitle}</strong>
      </div>
      <Box sx={styles.content}>{postContent}</Box>
    </Fragment>
  );
}

const styles = {
  content: {
    lineHeight: "110%",
    overflowX: "auto",
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    marginX: "-0.75rem",
  },
  half: {
    width: "100%",
    paddingX: "0.75rem",
    "@media (min-width: 992px)": {
      width: "50%",
    },
  },
};

export default BasicAssertion;
