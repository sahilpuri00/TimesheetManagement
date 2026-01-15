import { Link } from "react-router-dom";

export default function MainLayout({ children }) {
  return (
    <div>
      <nav>
        <Link to="/">Timesheet</Link> |{" "}
        <Link to="/approve">Approvals</Link> |{" "}
        <Link to="/reports">Reports</Link>
      </nav>
      <hr />
      {children}
    </div>
  );
}
