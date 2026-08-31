import { useState } from "react";
import { useAuth } from "./context/useAuth";
import Login from "./components/Login";
import Header from "./components/Header";
import DiktatInput from "./components/DiktatInput";
import ResultView from "./components/ResultView";

export default function App() {
  const { user, loading } = useAuth();
  const [analysisResult, setAnalysisResult] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-500 text-sm">Anwendung wird geladen...</p>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <Header />

        {/* Entweder ResultView ODER DiktatInput anzeigen */}
        {analysisResult ? (
          <ResultView
            data={analysisResult}
            onReset={() => setAnalysisResult(null)}
          />
        ) : (
          <DiktatInput onAnalysisComplete={(data) => setAnalysisResult(data)} />
        )}
      </div>
    </div>
  );
}
