import Button from "../../../Components/Button.jsx";

export default function Toggle({ label, on, onClick }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-xs text-slate-700">
      <span>{label}</span>
      <Button
        onClick={onClick}
        className={`rounded-full px-3 py-1 text-xs font-medium ${
          on ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
        }`}
        title={on ? "On" : "Off"}
      />
    </div>
  );
}