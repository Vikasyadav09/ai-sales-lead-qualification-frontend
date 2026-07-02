export default function SecuritySettings() {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Security
      </h2>

      <div className="space-y-4">
        <input
          type="password"
          className="border p-3 rounded-lg w-full"
          placeholder="New Password"
        />

        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Update Password
        </button>
      </div>
    </div>
  );
}