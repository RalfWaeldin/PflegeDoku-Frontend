export default function SendReportButton({ action, disabled }) {
  return (
    <div className="flex flex-col items-end gap-1.5">
      <button
        type="button"
        disabled={disabled}
        onClick={() => action(true)}
        className={`px-5 py-2 text-xs font-semibold rounded-lg shadow-sm transition ${
          disabled
            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
            : "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
        }`}
      >
        Sende Dokumentation zu Zielsystem
      </button>

      {disabled && (
        <span className="text-[11px] text-amber-700 font-medium">
          ⚠️ Übertragung nicht möglich: Bewohner nicht eindeutig zugeordnet.
        </span>
      )}
    </div>
  );
}
