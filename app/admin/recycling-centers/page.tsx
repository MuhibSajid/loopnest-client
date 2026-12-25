import { Resource } from "../resource";

export default function RecyclingCenters() {
  return (
    <Resource title="Recycling centers" path="/api/admin/recycling-centers" fields={[
      { name: "name", label: "Center name" },
      { name: "location", label: "Location" },
    ]} />
  );
}