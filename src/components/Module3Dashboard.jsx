import { useMemo, useState, useEffect } from "react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend
} from "recharts";

function Module3Dashboard({ data }) {
  const [selectedCountry, setSelectedCountry] = useState("");

  const countries = useMemo(() => {
    if (!data || data.length === 0) return [];
    return [...new Set(data.map((item) => item.country))]
      .filter(Boolean)
      .sort();
  }, [data]);

  useEffect(() => {
    if (countries.length > 0 && !selectedCountry) {
      setSelectedCountry(countries[0]);
    }
  }, [countries, selectedCountry]);

  const yearlyData = useMemo(() => {
    if (!selectedCountry) return [];

    const filtered = data.filter(
      (item) => item.country === selectedCountry
    );

    const yearMap = {};

    filtered.forEach((item) => {
      const year = Number(item.year);
      const ev = Number(item.ev_vehicles_registered || 0);
      const total = Number(item.total_vehicles_registered || 0);
      const stations = Number(item.charging_stations_count || 0);

      if (!yearMap[year]) {
        yearMap[year] = {
          year,
          ev: 0,
          nonEv: 0,
          stations: 0
        };
      }

      yearMap[year].ev += ev;
      yearMap[year].nonEv += (total - ev);
      yearMap[year].stations += stations;
    });

    return Object.values(yearMap).sort((a, b) => a.year - b.year);
  }, [data, selectedCountry]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-white p-4 border rounded-xl shadow-md text-sm">
          <p className="font-semibold">Year: {label}</p>
          <p>EV Registrations: {dataPoint.ev.toLocaleString()}</p>
          <p>Non-EV Registrations: {dataPoint.nonEv.toLocaleString()}</p>
          <p>Charging Stations: {dataPoint.stations.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  const insights = useMemo(() => {
    if (yearlyData.length < 2) return null;

    const first = yearlyData[0];
    const last = yearlyData[yearlyData.length - 1];

    const evGrowth = last.ev - first.ev;

    const latestYear = last.year;

    const latestRow = data.find(
      (item) =>
        item.country === selectedCountry &&
        Number(item.year) === latestYear
    );

    return {
      evGrowth,
      latestYear,
      evShare: latestRow?.ev_percentage_share,
      avgCostEV: latestRow?.avg_cost_ev
    };
  }, [yearlyData, data, selectedCountry]);

  return (
    <div className="grid grid-cols-1 gap-6">

      {/* Country Selector */}
      <div className="bg-white rounded-2xl shadow-lg">
        <div className="p-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold">
            Select Country for EV Adoption Analysis
          </h2>

          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            {countries.map((country, index) => (
              <option key={index} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dual Line Chart */}
      <div className="bg-white rounded-2xl shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            EV vs Non-EV Adoption Trend in {selectedCountry}
          </h2>

          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />

              <Line
                type="monotone"
                dataKey="ev"
                name="EV Registrations"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

              <Line
                type="monotone"
                dataKey="nonEv"
                name="Non-EV Registrations"
                stroke="#dc2626"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charging Stations Bar Chart */}
      <div className="bg-white rounded-2xl shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Charging Stations Growth in {selectedCountry}
          </h2>

          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar
                dataKey="stations"
                name="Charging Stations"
                fill="#16a34a"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Analytical Insights */}
      {insights && (
        <div className="bg-white rounded-2xl shadow-lg">
          <div className="p-6 space-y-3 text-gray-700">
            <h3 className="text-lg font-semibold">Analytical Insights</h3>

            <p>
              Over the observed period, EV registrations increased by
              <strong> {insights.evGrowth.toLocaleString()} vehicles</strong>
              in {selectedCountry}.
            </p>

            <p>
              In the most recent year ({insights.latestYear}), EVs accounted for
              <strong> {insights.evShare}%</strong> of total vehicle registrations.
            </p>

            <p>
              The average EV cost in {insights.latestYear} was approximately
              <strong> ${Number(insights.avgCostEV).toLocaleString()}</strong>.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
  
export default Module3Dashboard;