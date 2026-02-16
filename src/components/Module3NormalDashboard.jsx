import { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

function Module3NormalDashboard({ data }) {

  if (!data || !data.length) {
    return <p className="text-primary text-lg">Loading Data...</p>;
  }

  // ================================
  // Clean & Convert Safely
  // ================================
  const cleanedData = data
    .filter(row => row.Year && row.Country)
    .map(row => ({
      year: parseInt(row.Year),
      country: row.Country?.trim(),
      adoption: parseFloat(
        String(row.EV_Adoption_Rate).replace("%", "")
      ),
      cost: parseFloat(
        String(row.Average_EV_Cost).replace(/[$,]/g, "")
      )
    }))
    .filter(d =>
      !isNaN(d.year) &&
      !isNaN(d.adoption) &&
      !isNaN(d.cost)
    );

  if (!cleanedData.length) {
    return (
      <div className="text-red-600">
        Data parsing failed — check CSV column values.
      </div>
    );
  }

  // ================================
  // Unique Countries
  // ================================
  const countries = [
    ...new Set(cleanedData.map(d => d.country))
  ];

  const [selectedCountry, setSelectedCountry] = useState(
    countries[0]
  );

  // ================================
  // Filter by Country
  // ================================
  const filteredData = useMemo(() => {
    return cleanedData
      .filter(d => d.country === selectedCountry)
      .sort((a, b) => a.year - b.year);
  }, [cleanedData, selectedCountry]);

  return (
    <div className="space-y-8">

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-semibold text-primary mb-6">
          EV Adoption & Average EV Cost Trend by Country
        </h2>

        {/* Country Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Select Country
          </label>

          <select
            className="border rounded p-2 w-64"
            value={selectedCountry}
            onChange={(e) =>
              setSelectedCountry(e.target.value)
            }
          >
            {countries.map((country, index) => (
              <option key={index} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Line Chart */}
        <div className="h-96">
          <ResponsiveContainer>
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />

              <YAxis
                yAxisId="left"
                label={{
                  value: "EV Adoption Rate (%)",
                  angle: -90,
                  position: "insideLeft"
                }}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                label={{
                  value: "Average EV Cost",
                  angle: 90,
                  position: "insideRight"
                }}
              />

              <Tooltip />
              <Legend />

              <Line
                yAxisId="left"
                type="monotone"
                dataKey="adoption"
                stroke="#16a34a"
                strokeWidth={3}
                name="EV Adoption Rate"
              />

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="cost"
                stroke="#2563eb"
                strokeWidth={3}
                name="Average EV Cost"
              />

            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

export default Module3NormalDashboard;
