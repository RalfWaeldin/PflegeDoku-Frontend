import { useState } from "react";
import PatientInfo from "./viewitems/PatientInfo";
import VitalWerte from "./viewitems/Vitalwerte";
import ResultHeader from "./viewitems/ResultHeader";
import TextDisplays from "./viewitems/TextDisplays";
import ArrayListe from "./viewitems/ArrayListe";
import BewohnerValidierungsWarning from "./viewitems/BewohnerValidierungWarning";
import NewReportButton from "./viewitems/NewReportButton";
import SendReportButton from "./viewitems/SendReportButton";
import ModalSendreport from "./viewitems/ModalSendReport";

export default function ResultView({ data, onReset }) {
  const [showModal, setShowModal] = useState(false);

  if (!data) return null;

  const handleCloseModal = () => {
    setShowModal(false);
    if (onReset) onReset();
  };

  // Bedingung prüfen: Senden ist gesperrt, wenn Validierungstext vorhanden ODER keine ID zugewiesen ist
  const isSendDisabled = Boolean(data.bewohnervalidierung) || !data.bewohnerId;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6 relative">
      <ResultHeader
        timestamp={data.erfassungsZeitpunkt}
        language={data.originalSprache}
        status={data.status}
      />

      {/* Warnung bei Fehlschlag der Bewohnervalidierung */}
      {data.bewohnervalidierung && (
        <BewohnerValidierungsWarning warning={data.bewohnervalidierung} />
      )}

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

      {/* Aktions-Buttons am Ende des Berichts */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-200">
        <NewReportButton action={onReset} />
        <SendReportButton action={setShowModal} disabled={isSendDisabled} />
      </div>

      {/* Modales Fenster für Sende-Bestätigung */}
      {showModal && <ModalSendreport action={handleCloseModal} data={data} />}
    </div>
  );
}
