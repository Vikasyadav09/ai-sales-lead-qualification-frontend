export default function OrganizationForm() {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Organization Settings
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          className="border p-3 rounded-lg"
          placeholder="Organization Name"
          defaultValue="AI Sales Pvt Ltd"
        />

        <input
          className="border p-3 rounded-lg"
          placeholder="Industry"
          defaultValue="Software"
        />

        <input
          className="border p-3 rounded-lg col-span-2"
          placeholder="Website"
          defaultValue="https://aisales.com"
        />
      </div>
    </div>
  );
}