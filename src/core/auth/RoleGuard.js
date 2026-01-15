export default function RoleGuard({ role, children }) {
  const currentUserRole = "Manager"; // HARD-CODED

  if (currentUserRole !== role) {
    return <h3>Access Denied</h3>;
  }

  return children;
}
