import DataBlock from "./DataBlock";

export default function PatientInfo({ id, name, zimmer }) {
  //if (!info) return null;
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        Patient
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 text-sm">
        <DataBlock title="Id" value={id} />
        <DataBlock title="Name" value={name} />
        <DataBlock title="Zimmer" value={zimmer} />
      </div>
    </div>
  );
}
