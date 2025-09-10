export default function AlertsPanel({ alerts }) {
  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold">Alerts</h2>
      <ul className="mt-4 space-y-2">
        {alerts.map((a, i) => (
          <li key={i} className="text-sm">
            [{a.time}] {a.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
