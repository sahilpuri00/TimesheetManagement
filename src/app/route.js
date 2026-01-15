import { Routes, Route } from "react-router-dom";
import TimesheetEntryPage from "../features/timesheets/TimesheetEntryPage";
import TimesheetApprovalPage from "../features/timesheets/TimesheetApprovalPage";
import ReportsPage from "../features/reports/ReportsPage";
import RoleGuard from "../core/auth/RoleGuard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<TimesheetEntryPage />} />
      <Route
        path="/approve"
        element={
          <RoleGuard role="Manager">
            <TimesheetApprovalPage />
          </RoleGuard>
        }
      />
      <Route
        path="/reports"
        element={
          <RoleGuard role="Manager">
            <ReportsPage />
          </RoleGuard>
        }
      />
    </Routes>
  );
}
