import { Resource } from "../resource";

export default function Operators() {
  return (
    <Resource title="Operators" path="/api/admin/operators" createPath="/api/admin/operators" fields={[
      { name: "name", label: "Name" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "email", label: "Email", type: "email", createOnly: true },
      { name: "password", label: "Password (8+ characters)", type: "password", createOnly: true },
    ]} />
  );
}
