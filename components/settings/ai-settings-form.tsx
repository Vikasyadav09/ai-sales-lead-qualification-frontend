export default function AISettingsForm() {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        AI Configuration
      </h2>

      <div className="space-y-4">
        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Gemini API Key"
        />

        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Lead Score Threshold"
          defaultValue="70"
        />
      </div>
    </div>
  );
}