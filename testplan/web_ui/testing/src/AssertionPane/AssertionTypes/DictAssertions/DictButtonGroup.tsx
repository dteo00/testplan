import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faSortAmountUp,
  faSortAmountDown,
} from "@fortawesome/free-solid-svg-icons";
import OutlineButton from "../../../Common/OutlineButton";
import CopyButton from "./../CopyButton";
import {
  sortFlattenedJSON,
  flattenedDictToDOM,
  type DictRow,
} from "./dictAssertionUtils";
import { SORT_TYPES, FILTER_OPTIONS } from "./../../../Common/defaults";
import { uniqueId } from "./../../../Common/utils";

library.add(faSortAmountUp, faSortAmountDown);

const groupStyle = {
  display: "inline-flex",
  verticalAlign: "middle",
  paddingBottom: ".5rem",
  "& > button": {
    flex: "1 1 auto",
  },
  "& > button:not(:first-of-type)": {
    marginLeft: "-1px",
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  "& > button:not(:last-of-type)": {
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
};

interface DictButtonGroupProps {
  flattenedDict: DictRow[];
  setRowData: (rows: DictRow[]) => void;
  sortTypeList: symbol[];
  filterOptionList?: symbol[];
  defaultSortType?: symbol;
  defaultFilterOptions?: symbol[];
  uid?: string;
}

/**
 * Component that renders the buttons of table.
 * DictLog and FixLog will render sort alphabetically buttons. DictMatch and
 * FixMatch will render sort by alphabet buttons and sort/filter by status
 * buttons.
 *
 * dictAssertionUtils' {@link sortFlattenedJSON} function is called to sort
 * the table data to be displayed.
 */
function DictButtonGroup({
  defaultSortType,
  defaultFilterOptions,
  flattenedDict,
  uid,
  setRowData,
  sortTypeList,
  filterOptionList,
}: DictButtonGroupProps) {
  const sortAndFilterData = (SortType: symbol, filterOptions: symbol[]) => {
    let sortedData = flattenedDict;
    if (SortType !== SORT_TYPES.NONE) {
      sortedData = sortFlattenedJSON(
        flattenedDict,
        0,
        SortType === SORT_TYPES.REVERSE_ALPHABETICAL,
        SortType === SORT_TYPES.BY_STATUS
      );
    }
    if (filterOptions.indexOf(FILTER_OPTIONS.FAILURES_ONLY) >= 0) {
      sortedData = sortedData.filter((line) => line[2] === "Failed");
    }
    if (filterOptions.indexOf(FILTER_OPTIONS.EXCLUDE_IGNORABLE) >= 0) {
      sortedData = sortedData.filter((line) => line[2] !== "Ignored");
    }
    return sortedData;
  };

  const [selectedSortType, setSelectedSortType] = useState(
    defaultSortType || SORT_TYPES.NONE
  );
  const [selectedFilterOptions, setSelectedFilterOptions] = useState(
    defaultFilterOptions || []
  );
  const [sortedData, setSortedData] = useState(
    sortAndFilterData(selectedSortType, selectedFilterOptions)
  );

  const sortBy = (sortType: symbol) => {
    const newSortedData = sortAndFilterData(sortType, selectedFilterOptions);
    setRowData(newSortedData);
    setSelectedSortType(sortType);
    setSortedData(newSortedData);
  };

  const filterBy = (filterOption: symbol) => {
    const newFilterOptions =
      selectedFilterOptions.indexOf(filterOption) >= 0
        ? selectedFilterOptions.filter((opt) => opt !== filterOption)
        : selectedFilterOptions.concat([filterOption]);
    const newSortedData = sortAndFilterData(selectedSortType, newFilterOptions);
    setRowData(newSortedData);
    setSelectedFilterOptions(newFilterOptions);
    setSortedData(newSortedData);
  };

  const buttonUid = uid || uniqueId();
  const buttonMap: Record<
    symbol,
    { display: ReactNode; onClick: () => void }
  > = {
    [SORT_TYPES.NONE]: {
      display: "Original order",
      onClick: () => sortBy(SORT_TYPES.NONE),
    },
    [SORT_TYPES.ALPHABETICAL]: {
      display: (
        <FontAwesomeIcon
          size="sm"
          key="faSortAmountDown"
          icon="sort-amount-down"
        />
      ),
      onClick: () => sortBy(SORT_TYPES.ALPHABETICAL),
    },
    [SORT_TYPES.REVERSE_ALPHABETICAL]: {
      display: (
        <FontAwesomeIcon size="sm" key="faSortAmountUp" icon="sort-amount-up" />
      ),
      onClick: () => sortBy(SORT_TYPES.REVERSE_ALPHABETICAL),
    },
    [SORT_TYPES.BY_STATUS]: {
      display: "Status",
      onClick: () => sortBy(SORT_TYPES.BY_STATUS),
    },
    [FILTER_OPTIONS.FAILURES_ONLY]: {
      display: "Failures only",
      onClick: () => filterBy(FILTER_OPTIONS.FAILURES_ONLY),
    },
    [FILTER_OPTIONS.EXCLUDE_IGNORABLE]: {
      display: "Hide ignored items",
      onClick: () => filterBy(FILTER_OPTIONS.EXCLUDE_IGNORABLE),
    },
  };

  let buttonGroup: ReactNode[] = [];

  sortTypeList.forEach((sortType) => {
    buttonGroup.push(
      <OutlineButton
        key={buttonUid + "-" + sortType.toString()}
        onClick={buttonMap[sortType]["onClick"]}
        active={selectedSortType === sortType}
      >
        {buttonMap[sortType]["display"]}
      </OutlineButton>
    );
  });

  if (filterOptionList) {
    filterOptionList.forEach((filterOption) => {
      buttonGroup.push(
        <OutlineButton
          key={buttonUid + "-" + filterOption.toString()}
          onClick={buttonMap[filterOption]["onClick"]}
          active={selectedFilterOptions.indexOf(filterOption) >= 0}
        >
          {buttonMap[filterOption]["display"]}
        </OutlineButton>
      );
    });
  }

  let copyButton = <CopyButton value={flattenedDictToDOM(sortedData)} />;

  return (
    <Box role="group" sx={groupStyle}>
      {buttonGroup}
      {copyButton}
    </Box>
  );
}

export default DictButtonGroup;
