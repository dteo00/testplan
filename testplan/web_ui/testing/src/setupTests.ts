import "vitest-canvas-mock";
import "@testing-library/jest-dom";

// Fix the issue: https://github.com/plotly/react-plotly.js/issues/115
window.URL.createObjectURL = () => "";

window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
