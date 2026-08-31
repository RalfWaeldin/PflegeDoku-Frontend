export default function ModalSendreport({ action, data }) {
  if (!data) return null;

  // 1. Vorhandensein der Arrays & Texte prüfen
  const hasMassnahmen = data.massnahmen && data.massnahmen.length > 0;
  const hasMedikamente = data.medikamente && data.medikamente.length > 0;
  const hasBesonderheiten =
    data.besonderheiten && data.besonderheiten.length > 0;
  const hasPflegebericht = Boolean(data.pflegeberichtDeutsch);

  // 2. Hilfsfunktion zur Formatierung der Einzel-Vitalwerte
  const formatVitalItem = (key, val) => {
    if (val === null || val === undefined) return null;

    switch (key) {
      case "blutdruck":
        if (val.systolisch && val.diastolisch) {
          return {
            label: "Blutdruck",
            value: `${val.systolisch}/${val.diastolisch}`,
            unit: "mmHg",
          };
        }
        return null;
      case "pulsBpm":
        return { label: "Puls", value: val, unit: "BPM" };
      case "blutzuckerMgDl":
        return { label: "Blutzucker", value: val, unit: "mg/dL" };
      case "sauerstoffSaettigungProzent":
        return { label: "Sauerstoffsättigung", value: val, unit: "%" };
      case "temperaturCelsius":
        return { label: "Temperatur", value: val, unit: "°C" };
      case "gewichtKg":
        return { label: "Gewicht", value: val, unit: "kg" };
      case "trinkmengeMl":
        return { label: "Trinkmenge", value: val, unit: "ml" };
      case "schmerzSkalaNrs":
        return { label: "Schmerzskala (NRS)", value: val, unit: "/ 10" };
      default:
        return { label: key, value: String(val), unit: "" };
    }
  };

  const formattedVitalList = Object.entries(data.vitalwerte || {})
    .map(([k, v]) => formatVitalItem(k, v))
    .filter(Boolean);

  // 3. Datum/Zeit lesbar formatieren
  const formatDate = (isoString) => {
    if (!isoString) return "-";
    try {
      return new Date(isoString).toLocaleString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl border border-slate-100 h-[85vh] flex flex-col justify-between animate-in fade-in zoom-in duration-150">
        {/* Header mit Simulation-Hinweis (Fixiert) */}
        <div className="border-b border-slate-100 pb-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-600">
              <span className="text-xl">⚡</span>
              <h3 className="text-base font-bold text-slate-800">
                Simulation: Übertragung an Zielsystem
              </h3>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 rounded">
              Demonstration
            </span>
          </div>
        </div>

        {/* Info-Banner (Fixiert) */}
        <div className="py-2 shrink-0">
          <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg text-amber-900 text-xs leading-relaxed">
            <span className="font-semibold block mb-0.5">
              ℹ️ Test-Modus Aktiv
            </span>
            Es wurden keine Realdaten gesendet. Die folgende Aufstellung zeigt
            beispielhaft, welche Datensätze bei einer Live-Kopplung an die
            REST-API übermittelt werden würden:
          </div>
        </div>

        {/* SCROLLBEREICH: Von Metadaten-Infobox bis einschließlich Besonderheiten */}
        <div className="overflow-y-auto flex-1 pr-2 space-y-4 my-2 text-xs text-slate-600">
          {/* Gegliederte Infobox für Metadaten */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5 text-slate-700">
            <div className="flex justify-between border-b border-slate-200/60 pb-1">
              <span className="font-semibold text-slate-500">Zielsystem:</span>
              <span className="font-medium text-slate-800">myneva.swing</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-1">
              <span className="font-semibold text-slate-500">Bewohner:</span>
              <span className="font-medium text-slate-800">
                {data.bewohnerName
                  ? `${data.bewohnerName} (${data.bewohnerId || "-"})`
                  : data.bewohnerId || "-"}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-1">
              <span className="font-semibold text-slate-500">Mitarbeiter:</span>
              <span className="font-medium text-slate-800">
                {data.mitarbeiterId || "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">
                Sendezeitpunkt:
              </span>
              <span className="font-medium text-slate-800">
                {formatDate(data.erfassungsZeitpunkt)}
              </span>
            </div>
          </div>

          <p className="font-semibold text-slate-700 pt-1">
            Gefilterte Nutzdaten zur Übertragung:
          </p>

          <ul className="space-y-2">
            {/* Pflegebericht (max 4 Zeilen mit interner Scrollbar bei Bedarf) */}
            {hasPflegebericht && (
              <li className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-800 block mb-1">
                  📝 Pflegebericht (Verlaufseintrag)
                </span>
                <div className="text-slate-600 max-h-[5.5rem] overflow-y-auto pr-1 leading-relaxed">
                  {data.pflegeberichtDeutsch}
                </div>
              </li>
            )}

            {/* Vitalwerte */}
            {formattedVitalList.length > 0 && (
              <li className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-800 block mb-1.5">
                  📊 Vitalwerte ({formattedVitalList.length} Parameter)
                </span>
                <div className="space-y-1">
                  {formattedVitalList.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between border-b border-slate-100 last:border-none pb-0.5 last:pb-0"
                    >
                      <span className="text-slate-600 font-medium">
                        {item.label}:
                      </span>
                      <span className="text-slate-800 font-semibold">
                        {item.value} {item.unit}
                      </span>
                    </div>
                  ))}
                </div>
              </li>
            )}

            {/* Maßnahmen */}
            {/* Maßnahmen */}
            {hasMassnahmen && (
              <li className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-800 block mb-2">
                  ⚡ Maßnahmen ({data.massnahmen.length})
                </span>
                {/* Max-Höhe für ca. 3 Einträge mit Scrollbar bei Bedarf */}
                <div className="space-y-2 max-h-[11.5rem] overflow-y-auto pr-1">
                  {data.massnahmen.map((m, index) => (
                    <div
                      key={index}
                      className="p-2 bg-white rounded border border-slate-200/80 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800">
                          {m.massnahmeCode}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 text-[10px] font-semibold rounded ${
                            m.durchgefuehrt
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {m.durchgefuehrt
                            ? "Durchgeführt"
                            : "Nicht durchgeführt"}
                        </span>
                      </div>
                      {m.beschreibung && (
                        <p className="text-slate-600 text-[11px] leading-snug">
                          {m.beschreibung}
                        </p>
                      )}
                      {m.anmerkung && (
                        <p className="text-slate-400 text-[10px] italic">
                          Anmerkung: {m.anmerkung}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            )}

            {/* Medikamente */}
            {hasMedikamente && (
              <li className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-800 block mb-2">
                  💊 Medikation ({data.medikamente.length})
                </span>
                {/* Max-Höhe für ca. 3 Einträge mit Scrollbar bei Bedarf */}
                <div className="space-y-2 max-h-[11.5rem] overflow-y-auto pr-1">
                  {data.medikamente.map((m, index) => (
                    <div
                      key={index}
                      className="p-2 bg-white rounded border border-slate-200/80 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800">
                          {m.medikamentName || m.name}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 text-[10px] font-semibold rounded ${
                            m.status === "verabreicht" || m.durchgefuehrt
                              ? "bg-emerald-100 text-emerald-800"
                              : m.status === "abgelehnt"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {m.status ||
                            (m.durchgefuehrt ? "Verabreicht" : "Offen")}
                        </span>
                      </div>
                      {(m.dosierung || m.dosis) && (
                        <p className="text-slate-600 text-[11px] leading-snug">
                          Dosierung:{" "}
                          <span className="font-medium text-slate-700">
                            {m.dosierung || m.dosis}
                          </span>
                        </p>
                      )}
                      {m.anmerkung && (
                        <p className="text-slate-400 text-[10px] italic">
                          Anmerkung: {m.anmerkung}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            )}

            {/* Besonderheiten */}
            {hasBesonderheiten && (
              <li className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-800 block mb-2">
                  ⚠️ Besonderheiten ({data.besonderheiten.length})
                </span>
                {/* Max-Höhe für ca. 3 Einträge mit Scrollbar bei Bedarf */}
                <div className="space-y-2 max-h-[11.5rem] overflow-y-auto pr-1">
                  {data.besonderheiten.map((b, index) => (
                    <div
                      key={index}
                      className="p-2 bg-white rounded border border-slate-200/80 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800">
                          {b.kategorie || b.titel || "Besonderheit"}
                        </span>
                        {(b.schweregrad || b.prioritaet || b.status) && (
                          <span
                            className={`px-1.5 py-0.5 text-[10px] font-semibold rounded ${
                              b.schweregrad === "hoch" ||
                              b.prioritaet === "hoch"
                                ? "bg-rose-100 text-rose-800"
                                : b.schweregrad === "mittel"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {b.schweregrad || b.prioritaet || b.status}
                          </span>
                        )}
                      </div>
                      {(b.beschreibung || b.text || b.anmerkung) && (
                        <p className="text-slate-600 text-[11px] leading-snug">
                          {b.beschreibung || b.text || b.anmerkung}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            )}
          </ul>
        </div>

        {/* Footer (Fixiert) */}
        <div className="flex justify-end pt-3 border-t border-slate-100 shrink-0">
          <button
            type="button"
            onClick={action}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition cursor-pointer"
          >
            Simulation schließen
          </button>
        </div>
      </div>
    </div>
  );
}
