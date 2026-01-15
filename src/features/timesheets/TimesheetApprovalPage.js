import { useSelector, useDispatch } from "react-redux";
import { approve, reject } from "./timesheetSlice";

export default function TimesheetApprovalPage() {
  const timesheets = useSelector(s => s.timesheets.timesheets);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Pending Approvals</h2>
      {timesheets
        .filter(t => t.status === "Submitted")
        .map(t => (
          <div key={t.id}>
            <p>{t.id}</p>
            <button onClick={() => dispatch(approve(t.id))}>
              Approve
            </button>
            <button
              onClick={() =>
                dispatch(reject({ id: t.id, comment: "Incorrect hours" }))
              }
            >
              Reject
            </button>
          </div>
        ))}
    </div>
  );
}
