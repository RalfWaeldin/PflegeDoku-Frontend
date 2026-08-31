import { useState, useRef, useEffect } from "react";
import { fetchWithAuth } from "../api/client";

export default function DiktatInput({ onAnalysisComplete }) {
  const [text, setText] = useState("");
  const [selectedBewohnerId, setSelectedBewohnerId] = useState("");
  const [bewohnerListe, setBewohnerListe] = useState([]);

  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingBewohner, setLoadingBewohner] = useState(false);
  const [error, setError] = useState("");

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // Bewohner-Optionen laden
  useEffect(() => {
    async function loadBewohner() {
      setLoadingBewohner(true);
      try {
        const data = await fetchWithAuth("/bewohner");
        setBewohnerListe(data || []);
      } catch (err) {
        console.error("Fehler beim Laden der Bewohnerliste:", err);
      } finally {
        setLoadingBewohner(false);
      }
    }
    loadBewohner();
  }, []);

  // Browser-unabhängige Sprachaufnahme starten/stoppen
  const toggleRecording = async () => {
    if (isRecording) {
      // Aufnahme stoppen
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    try {
      // 1. Mikrofon-Zugriff (Browserübergreifend)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];

      // MimeType wählen (Fallback für Safari vs Chrome)
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";

      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        // Stream-Tracks stoppen (Mikrofon-Icon im Browser schließe/freigeben)
        stream.getTracks().forEach((track) => track.stop());

        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        await sendAudioToBackendForTranscription(audioBlob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setError("");
    } catch (err) {
      console.error("Fehler beim Zugriff auf das Mikrofon:", err);
      setError("Mikrofonzugriff verweigert oder nicht unterstützt.");
      setIsRecording(false);
    }
  };

  // Audiodatei an Backend-Whisper/STT Endpoint senden
  const sendAudioToBackendForTranscription = async (audioBlob) => {
    setIsTranscribing(true);
    setError("");

    const formData = new FormData();
    formData.append("file", audioBlob, "diktat.webm");

    try {
      // Neuer Backend-Endpoint für Sprachumwandlung
      const response = await fetchWithAuth("/audio/transkribieren", {
        method: "POST",
        body: formData, // Hinweis: fetchWithAuth sollte bei FormData den Content-Type Header NICHT auf application/json setzen!
      });

      if (response && response.transkript) {
        setText((prev) =>
          prev ? `${prev} ${response.transkript}` : response.transkript,
        );
      }
    } catch (err) {
      console.error("Transkriptionsfehler:", err);
      setError("Audio-Transkription fehlgeschlagen.");
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setError("");

    const payload = {
      audioText: text,
      ...(selectedBewohnerId && { bewohnerId: selectedBewohnerId }),
    };

    try {
      const result = await fetchWithAuth("/visiten/analysieren", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      onAnalysisComplete(result);
    } catch (err) {
      setError(err?.message || "Analyse der Visite fehlgeschlagen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Visitendiktat / Freitext
        </h2>
        <button
          type="button"
          onClick={toggleRecording}
          disabled={isTranscribing || loading}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-2 border transition cursor-pointer ${
            isRecording
              ? "bg-red-500 text-white border-red-600 animate-pulse"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isRecording ? "bg-white" : "bg-red-500"
            }`}
          />
          {isRecording
            ? "Aufnahme stoppen..."
            : isTranscribing
              ? "Transkribiere..."
              : "Sprachaufnahme starten"}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="bewohner-select"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Bewohner/in zuordnen (Optional):
          </label>
          <select
            id="bewohner-select"
            value={selectedBewohnerId}
            onChange={(e) => setSelectedBewohnerId(e.target.value)}
            disabled={loadingBewohner || loading || isTranscribing}
            className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white text-slate-800 font-sans"
          >
            <option value="">
              -- Keinen Bewohner auswählen (wird aus Diktat analysiert) --
            </option>
            {bewohnerListe.map((b) => (
              <option key={b.bewohnerId} value={b.bewohnerId}>
                {b.anzeigeName}
              </option>
            ))}
          </select>
        </div>

        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            isTranscribing
              ? "Wandle Audio in Text um..."
              : "Sprechen oder tippen Sie hier das Visitendiktat ein..."
          }
          disabled={isTranscribing}
          className="w-full p-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-sans disabled:bg-slate-50"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              setText("");
              setSelectedBewohnerId("");
            }}
            disabled={
              (!text && !selectedBewohnerId) || isTranscribing || loading
            }
            className="px-4 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 transition cursor-pointer"
          >
            Formular leeren
          </button>
          <button
            type="submit"
            disabled={loading || !text.trim() || isTranscribing}
            className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg shadow-sm transition cursor-pointer"
          >
            {loading ? "Analysiere Diktat..." : "Diktat analysieren"}
          </button>
        </div>
      </form>
    </div>
  );
}
