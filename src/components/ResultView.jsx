import PatientInfo from "./viewitems/PatientInfo";
import VitalWerte from "./viewitems/Vitalwerte";
import ResultHeader from "./viewitems/ResultHeader";
import TextDisplays from "./viewitems/TextDisplays";
import ArrayListe from "./viewitems/ArrayListe";

export default function ResultView({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
      <ResultHeader
        timestamp={data.erfassungsZeitpunkt}
        language={data.originalSprache}
        status={data.status}
      />

      <PatientInfo
        id={data.bewohnerId}
        name={data.bewohnerName}
        zimmer={data.zimmerNummer}
      />
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        TEXT
      </h3>
      <TextDisplays
        orginaltext={data.originalAudioText}
        pflegetext={data.pflegeberichtDeutsch}
      />

      <VitalWerte werte={data.vitalwerte} />

      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        MASSNAHMEN
      </h3>
      <ArrayListe daten={data.massnahmen} />

      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        MEDIKAMENTE
      </h3>
      <ArrayListe daten={data.medikamente} />

      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        BESONDERHEITEN
      </h3>
      <ArrayListe daten={data.besonderheiten} />
    </div>
  );
}
