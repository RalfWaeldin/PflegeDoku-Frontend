import { useState } from "react";
import { useAuth } from "./context/AuthContext";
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
        <DiktatInput onAnalysisComplete={(data) => setAnalysisResult(data)} />
        {analysisResult && <ResultView data={analysisResult} />}
      </div>
    </div>
  );
}
