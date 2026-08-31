export default function NewReportButton({ action }) {
  return (
    <button
      type="button"
      id="newReport"
      onClick={action}
      className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
    >
      Erfasse anderen Report
    </button>
  );
}
