import React from "react";
import { createRoot } from "react-dom/client";
import BatchReport from "./Report/BatchReport";
import InteractiveReport from "./Report/InteractiveReport";
import EmptyReport from "./Report/EmptyReport";
import { ErrorBoundary } from "./Common/ErrorBoundary";

import "./index.css";
import "bootstrap/dist/css/bootstrap-reboot.css";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./Common/theme";

import { Buffer } from "buffer";
Object.assign(window, { Buffer });

/**
 * This single App provides multiple functions controlled via the URL path
 * accessed. We are using React-Router to control which type of report is
 * rendered and to extract the report UID from the URL when necessary.
 */
const AppRouter = () => (
  <ThemeProvider theme={theme}>
    <Router>
      <Switch>
        <Route
          path="/testplan/:uid/:selection*"
          render={(routeProps) => (
            <ErrorBoundary>
              <BatchReport {...routeProps} />
            </ErrorBoundary>
          )}
        />
        <Route
          path="/interactive/:uid?/:selection*"
          render={(routeProps) => (
            <ErrorBoundary>
              <InteractiveReport {...routeProps} />
            </ErrorBoundary>
          )}
        />
        <Route component={EmptyReport} />
      </Switch>
    </Router>
  </ThemeProvider>
);

createRoot(document.getElementById("root")!).render(<AppRouter />);
