import { useState, useEffect } from "react";
import Papa from "papaparse";
import Module3Dashboard from "../components/Module3Dashboard";

function Module3() {

  const [data, setData] = useState([]);

  // ================================
  // Load Dataset
  // ================================
  useEffect(() => {
    Papa.parse("/data/ev_adoption_dataset.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (result) => {
        console.log("Module 3 Data Loaded:", result.data);
        setData(result.data);
      },
      error: (err) => {
        console.error("CSV Load Error:", err);
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-lightGreen via-white to-blue-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary to-darkGreen text-white py-10 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">📈</span>
            <h1 className="text-4xl md:text-5xl font-bold">Market Adoption Analytics</h1>
          </div>
          <p className="text-lg opacity-90 max-w-2xl">Explore EV adoption trends, charging infrastructure growth, and market dynamics</p>
        </div>
      </div>

      {/* Dashboard */}
      <div className="container mx-auto px-6 md:px-12 py-10">
        <div className="animate-fade-in-up">
          <Module3Dashboard data={data} />
        </div>
      </div>
    </div>
  );
}

export default Module3;
