export default function StatCard({ value, label, note }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
      <p className="text-xs text-slate-500">{note}</p>
    </div>
  );
}