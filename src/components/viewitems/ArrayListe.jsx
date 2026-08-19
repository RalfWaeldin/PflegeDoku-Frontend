export default function ArrayListe({ daten = [] }) {
  if (!daten || daten.length === 0) {
    return (
      <div className="p-3 text-xs text-indigo-400">Keine Daten vorhanden.</div>
    );
  }

  const firstdatenrecord = daten[0];
  const datenkeys = Object.keys(firstdatenrecord);
  const headerlabels = datenkeys.map((item) => keyToLabel(item));
  const datenvalues = daten.map((record) => Object.values(record));

  const spaltenAnzahl = datenkeys.length;
  const gridStyle = {
    gridTemplateColumns: `repeat(${spaltenAnzahl}, minmax(0, 1fr))`,
  };

  return (
    <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-100">
      {/* Header Labels */}
      <div
        className="text-xs pb-2 text-indigo-600 font-semibold grid gap-3 border-b border-indigo-100"
        style={gridStyle}
      >
        {headerlabels.map((label, index) => (
          <div key={index} className="truncate" title={label}>
            {label}
          </div>
        ))}
      </div>

      {/* Werte */}
      <div
        className="h-16 text-xs text-indigo-900 grid gap-3 pt-2 overflow-scroll"
        style={gridStyle}
      >
        {datenvalues.flatMap((record, rowIndex) =>
          record.map((item, colIndex) => {
            const textWert =
              typeof item === "object" && item !== null
                ? JSON.stringify(item)
                : String(item ?? "");

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className="truncate h-4 cursor-default"
                title={textWert}
              >
                {textWert}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}

function keyToLabel(key) {
  const words = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
