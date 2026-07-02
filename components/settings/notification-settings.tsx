export default function NotificationSettings() {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Notifications
      </h2>

      <div className="space-y-4">
        <label className="flex gap-3">
          <input type="checkbox" defaultChecked />
          Email Notifications
        </label>

        <label className="flex gap-3">
          <input type="checkbox" defaultChecked />
          Daily Reports
        </label>

        <label className="flex gap-3">
          <input type="checkbox" />
          Slack Notifications
        </label>
      </div>
    </div>
  );
}