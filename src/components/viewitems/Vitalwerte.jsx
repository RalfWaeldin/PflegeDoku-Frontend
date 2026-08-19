import DataBlock from "./DataBlock";

export default function VitalWerte({ werte }) {
  //if (!info) return null;
  const blutdruck =
    werte.blutdruck && werte.blutdruck.diastolisch && werte.blutdruck.systolisch
      ? werte.blutdruck.diastolisch + "/" + werte.blutdruck.systolisch
      : "unknown";
  const blutdrucksuffix = null;
  const puls = werte.pulsBpm ? werte.pulsBpm : "unknown";
  const pulssuffix = puls == "unknown" ? null : "Bpm";
  const temperature = werte.temperaturCelsius
    ? werte.temperaturCelsius
    : "unknown";
  const temperaturesufix = temperature == "unknown" ? null : "°C";
  const blutzucker = werte.blutzuckerMgDl ? werte.blutzuckerMgDl : "unknown";
  const blutzuckersuffix = blutzucker == "unknown" ? null : "mg/dL";
  const gewicht = werte.gewichtKg ? werte.gewichtKg : "unknown";
  const gewichtsuffix = gewicht == "unknown" ? null : "kg";
  const sauerstoffsaettigung = werte.sauerstoffSaettigungProzent
    ? werte.sauerstoffSaettigungProzent
    : "unknown";
  const sauerstoffsaettigungsuffix =
    sauerstoffsaettigung == "unknown" ? null : "%";
  const schmerz = werte.schmerzSkalaNrs ? werte.schmerzSkalaNrs : "unknown";
  const schmerzsuffix = null;
  const trinkmenge = werte.schmerzSkalaNrs ? werte.schmerzSkalaNrs : "unknown";
  const trinkmengesuffix = trinkmenge == "unknown" ? null : "ml";

  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        Vitalparameter
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <DataBlock
          title="Blutdruck"
          value={blutdruck}
          suffix={blutdrucksuffix}
        />
        <DataBlock title="Puls" value={puls} suffix={pulssuffix} />
        <DataBlock
          title="Temperatur"
          value={temperature}
          suffix={temperaturesufix}
        />
        <DataBlock
          title="Blutzucker"
          value={blutzucker}
          suffix={blutzuckersuffix}
        />
        <DataBlock title="Gewicht" value={gewicht} suffix={gewichtsuffix} />
        <DataBlock
          title="Sauerstoffsättigung"
          value={sauerstoffsaettigung}
          suffix={sauerstoffsaettigungsuffix}
        />
        <DataBlock
          title="Schmerz (NRS)"
          value={schmerz}
          suffix={schmerzsuffix}
        />
        <DataBlock
          title="Trinkmenge"
          value={trinkmenge}
          suffix={trinkmengesuffix}
        />
      </div>
    </div>
  );
}
