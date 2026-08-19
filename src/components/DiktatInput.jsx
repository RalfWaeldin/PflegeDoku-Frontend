import { useState, useRef } from "react";
import { fetchWithAuth } from "../api/client";

export default function DiktatInput({ onAnalysisComplete }) {
  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Spracherkennung wird von Ihrem Browser nicht unterstützt.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "de-DE";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setText((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognition.onerror = (err) => {
      console.error("Spracherkennungsfehler:", err);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsRecording(true);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setError("");

    try {
      const result = await fetchWithAuth("/visiten/analysieren", {
        method: "POST",
        body: JSON.stringify({ audioText: text }),
      });
      onAnalysisComplete(result);
    } catch (err) {
      if (err) {
        switch (err.message) {
          case "Fehler (403)":
            setError(err.message + ": Analyse der Visite fehlgeschlagen.");
            break;
          default:
            setError(
              err.message +
                ": Analyse der Visite aus unbekanntem Grund fehlgeschlagen.",
            );
            break;
        }
      } else {
        setError("Analyse der Visite aus unbekanntem Grund fehlgeschlagen.");
      }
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
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-2 border transition cursor-pointer ${
            isRecording
              ? "bg-red-500 text-white border-red-600 animate-pulse"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${isRecording ? "bg-white" : "bg-red-500"}`}
          />
          {isRecording ? "Aufnahme stoppen..." : "Sprachaufnahme starten"}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Sprechen oder tippen Sie hier das Visitendiktat ein..."
          className="w-full p-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-sans"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setText("")}
            disabled={!text}
            className="px-4 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 transition cursor-pointer"
          >
            Text leeren
          </button>
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg shadow-sm transition cursor-pointer"
          >
            {loading ? "Analysiere Diktat..." : "Diktat analysieren"}
          </button>
        </div>
      </form>
    </div>
  );
}
