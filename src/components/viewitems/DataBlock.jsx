export default function DataBlock({ title, value, suffix }) {
  if (value == "unknown")
    return (
      <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-100">
        <span className="text-xs text-indigo-600 block">{title}</span>
        <span className="text-base italic text-indigo-400">n/a</span>
      </div>
    );
  const displayvalue = suffix ? value + " " + suffix : value;
  return (
    <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-100">
      <span className="text-xs text-indigo-600 block">{title}</span>
      <span className="text-base font-bold text-indigo-900">
        {displayvalue}
      </span>
    </div>
  );
}
