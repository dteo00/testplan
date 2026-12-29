import React, { type ComponentProps } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { BLACK, COLUMN_WIDTH, EXPAND_STATUS, RED } from "../../Common/defaults";

import type { Status } from "../../Common/types";
import Toolbar from "../Toolbar";
import {
  ReloadButton,
  ResetButton,
  AbortButton,
  RunAllButton,
} from "../InteractiveButtons";

function defaultProps(): ComponentProps<typeof Toolbar> {
  return {
    status: "passed",
    expandStatus: EXPAND_STATUS.DEFAULT,
    updateExpandStatusFunc: vi.fn(),
    updateFilterFunc: vi.fn(),
    updateTagsDisplayFunc: vi.fn(),
    handleNavFilter: vi.fn(),
    filterBoxWidth: `${COLUMN_WIDTH}em`,
  };
}

const iconTitles = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("title"), (t) => t.textContent);

describe("Toolbar", () => {
  let props: ComponentProps<typeof Toolbar>;

  beforeEach(() => {
    props = defaultProps();
  });

  it("renders the buttons", () => {
    const { container } = render(<Toolbar {...props} />);
    expect(iconTitles(container)).toMatchSnapshot();
  });

  it.each<[Status, string]>([
    ["failed", RED],
    ["unknown", BLACK],
  ])(
    "uses the matching colour when status is %s",
    (status, backgroundColor) => {
      render(<Toolbar {...props} status={status} />);
      expect(
        screen.getAllByRole("list", { hidden: true })[0].parentElement
      ).toHaveStyle({
        backgroundColor,
      });
    }
  );

  it("inserts extra buttons into the toolbar", () => {
    const runAllCbk = vi.fn();
    props.extraButtons = [
      RunAllButton({ running: false, runAllCbk }),
      ReloadButton({ reloading: false, reloadCbk: vi.fn() }),
      ResetButton({ resetting: false, resetStateCbk: vi.fn() }),
      AbortButton({ aborting: false, abortCbk: vi.fn() }),
    ];
    render(<Toolbar {...props} />);
    expect(screen.getByTitle("Reload code")).toBeInTheDocument();
    expect(screen.getByTitle("Abort Testplan")).toBeInTheDocument();
    fireEvent.click(screen.getByTitle("Run all tests"));
    expect(runAllCbk).toHaveBeenCalledTimes(1);
  });
});
