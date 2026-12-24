import { Resource } from "../resource";

export default function Catalog() {
  return (
    <>
      <Resource title="Waste categories" path="/api/admin/categories" fields={[
        { name: "name", label: "Name" },
        { name: "pricePerKg", label: "Price per kg (৳)", type: "number" },
        { name: "description", label: "Description" },
        { name: "image", label: "Image URL", type: "url" },
        { name: "examples", label: "Examples (comma separated)", type: "list" },
      ]} />
      <Resource title="Service areas" path="/api/admin/areas" fields={[
        { name: "name", label: "Area name" },
        { name: "city", label: "City" },
        { name: "description", label: "Description", optional: true },
      ]} />
      <Resource title="Recycling centers" path="/api/admin/recycling-centers" fields={[
        { name: "name", label: "Center name" },
        { name: "location", label: "Location" },
      ]} />
    </>
  );
}
