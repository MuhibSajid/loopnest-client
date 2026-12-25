import { Resource } from "../resource";

export default function Areas() {
  return (
    <Resource title="Service areas" path="/api/admin/areas" fields={[
      { name: "name", label: "Area name" },
      { name: "city", label: "City or district" },
      { name: "description", label: "Short description" },
    ]} />
  );
}