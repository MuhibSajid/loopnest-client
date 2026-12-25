import { Resource } from "../resource";

export default function Categories() {
  return (
    <Resource title="Waste categories" path="/api/admin/categories" fields={[
      { name: "name", label: "Name" },
      { name: "pricePerKg", label: "Price per kg (৳)", type: "number" },
      { name: "description", label: "Description" },
      { name: "image", label: "Category image", type: "image" },
      { name: "examples", label: "Examples (comma separated)", type: "list" },
    ]} />
  );
}