import { useSelector } from "react-redux";

export default function ReportsPage() {
  const timesheets = useSelector(s => s.timesheets.timesheets);

  const totalHours = timesheets.flatMap(t => t.entries || [])
    .reduce((sum, e) => sum + Number(e.hours || 0), 0);

  return (
    <div>
      <h2>Reports</h2>
      <p>Total Hours Logged: {totalHours}</p>
    </div>
  );
}
