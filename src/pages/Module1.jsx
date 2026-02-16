import { useState, useEffect } from "react";
import Papa from "papaparse";
import NormalDashboard from "../components/NormalDashboard";
import InteractiveDashboard from "../components/InteractiveDashboard";

function Module1() {
  const [view, setView] = useState("normal");
  const [data, setData] = useState([]);

  useEffect(() => {
    Papa.parse("/data/ev_dataset.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (result) => {
        setData(result.data);
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-lightGreen via-white to-blue-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary to-darkGreen text-white py-10 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">🔋</span>
            <h1 className="text-4xl md:text-5xl font-bold">Battery Intelligence</h1>
          </div>
          <p className="text-lg opacity-90 max-w-2xl">Analyze state-of-health, degradation patterns, and charging optimization strategies</p>
        </div>
      </div>

      {/* Controls */}
      <div className="container mx-auto px-6 md:px-12 mt-8 mb-8">
        <div className="flex gap-4 flex-wrap">
          <button
            onClick={() => setView("normal")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              view === "normal" 
                ? "bg-primary text-white shadow-lg" 
                : "bg-white border-2 border-gray-300 text-gray-700 hover:border-primary"
            }`}
          >
            📊 Static Analysis
          </button>

          <button
            onClick={() => setView("interactive")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              view === "interactive" 
                ? "bg-primary text-white shadow-lg" 
                : "bg-white border-2 border-gray-300 text-gray-700 hover:border-primary"
            }`}
          >
            🎯 Interactive Exploration
          </button>
        </div>
      </div>

      {/* Dashboard */}
      <div className="container mx-auto px-6 md:px-12 pb-12">
        <div className="animate-fade-in-up">
          {view === "normal" 
            ? <NormalDashboard data={data} /> 
            : <InteractiveDashboard data={data} />
          }
        </div>
      </div>
    </div>
  );
}

export default Module1;
