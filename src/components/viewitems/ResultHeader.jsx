import HeaderDatablock from "./HeaderDataBlock";

export default function ResultHeader({ timestamp, language, status }) {
  return (
    <div className="flex justify-between items-center border-b border-slate-100 pb-4">
      <div>
        <h2 className="text-lg font-bold text-slate-800">Analyseergebnis</h2>
        <p className="text-xs text-slate-500">
          Strukturierte Extraktion aus dem Diktat
        </p>
      </div>
      <HeaderDatablock
        title="Erfassungszeitpunkt"
        value={new Date(timestamp).toLocaleString("de-DE")}
      />
      <HeaderDatablock title="Orginal Sprache" value={language} />
      <HeaderDatablock title="Status" value={status} />
    </div>
  );
}
