import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function NormalDashboard({ data }) {

  const cleanedData = data
    .filter(item =>
      item &&
      item.battery_capacity_kWh &&
      item.range_km
    )
    .map(item => ({
      ...item,
      battery_capacity_kWh: Number(item.battery_capacity_kWh),
      efficiency_wh_per_km: Number(item.efficiency_wh_per_km),
      fast_charging_power_kw_dc: Number(item.fast_charging_power_kw_dc),
      range_km: Number(item.range_km),
      number_of_cells: Number(item.number_of_cells)
    }));

  if (!cleanedData.length) {
    return <p className="text-primary text-lg animate-pulse">Loading Data...</p>;
  }

  const avgBatteryCapacity = useMemo(() => {
    return cleanedData.reduce((sum, item) => sum + item.battery_capacity_kWh, 0) / cleanedData.length;
  }, [cleanedData]);

  const EfficiencyTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-primary rounded-lg shadow-lg text-sm">
          <p className="font-semibold text-primary">{label}</p>
          <p>Efficiency: {dataPoint.efficiency_wh_per_km} Wh/km</p>
          <p>Battery: {dataPoint.battery_capacity_kWh} kWh</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-10 animate-fade-in-up">

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border-2 border-primary border-opacity-20 shadow-lg hover:shadow-xl hover:border-opacity-50">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-gray-600 font-medium">Average Capacity</div>
              <div className="text-3xl font-bold text-gradient mt-2">{avgBatteryCapacity.toFixed(1)}</div>
              <div className="text-xs text-gray-500 mt-1">kWh</div>
            </div>
            <div className="text-4xl opacity-30">🔋</div>
          </div>
        </div>
        <div className="card bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-primary border-opacity-20 shadow-lg hover:shadow-xl hover:border-opacity-50">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-gray-600 font-medium">Models Analyzed</div>
              <div className="text-3xl font-bold text-gradient mt-2">{cleanedData.length}</div>
              <div className="text-xs text-gray-500 mt-1">vehicles</div>
            </div>
            <div className="text-4xl opacity-30">📊</div>
          </div>
        </div>
        <div className="card bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border-2 border-primary border-opacity-20 shadow-lg hover:shadow-xl hover:border-opacity-50">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-gray-600 font-medium">Top Efficiency</div>
              <div className="text-3xl font-bold text-gradient mt-2">{Math.min(...cleanedData.map(d => d.efficiency_wh_per_km)).toFixed(1)}</div>
              <div className="text-xs text-gray-500 mt-1">Wh/km</div>
            </div>
            <div className="text-4xl opacity-30">⚡</div>
          </div>
        </div>
      </div>

      {/* Chart 1: Battery Capacity */}
      <div className="card bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
        <div className="flex items-baseline gap-3 mb-6">
          <h2 className="text-2xl font-bold text-primary">Battery Capacity Analysis</h2>
          <span className="text-3xl">🔋</span>
        </div>
        <p className="text-gray-600 mb-6">Distribution of battery capacity across different EV models</p>
        <div className="h-72 bg-gradient-primary rounded-xl p-2">
          <ResponsiveContainer>
            <BarChart data={cleanedData.slice(0, 15)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="brand" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="battery_capacity_kWh" fill="#16a34a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Efficiency */}
      <div className="card bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
        <div className="flex items-baseline gap-3 mb-6">
          <h2 className="text-2xl font-bold text-primary">Efficiency Metrics</h2>
          <span className="text-3xl">⚡</span>
        </div>
        <p className="text-gray-600 mb-6">Energy efficiency comparing different EV models</p>
        <div className="h-72 bg-gradient-primary rounded-xl p-2">
          <ResponsiveContainer>
            <BarChart data={cleanedData.slice(0, 15)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="brand" />
              <YAxis />
              <Tooltip content={<EfficiencyTooltip />} />
              <Bar dataKey="efficiency_wh_per_km" fill="#065f46" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3: Fast Charging */}
      <div className="card bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
        <div className="flex items-baseline gap-3 mb-6">
          <h2 className="text-2xl font-bold text-primary">Fast Charging Capacity</h2>
          <span className="text-3xl">🔌</span>
        </div>
        <p className="text-gray-600 mb-6">DC Fast Charging power output across models</p>
        <div className="h-72 bg-gradient-primary rounded-xl p-2">
          <ResponsiveContainer>
            <BarChart data={cleanedData.slice(0, 15)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="brand" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fast_charging_power_kw_dc" fill="#15803d" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 4: Range Correlation */}
      <div className="card bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
        <div className="flex items-baseline gap-3 mb-6">
          <h2 className="text-2xl font-bold text-primary">Range vs Capacity Correlation</h2>
          <span className="text-3xl">📈</span>
        </div>
        <p className="text-gray-600 mb-6">How battery capacity impacts vehicle range</p>
        <div className="h-80 bg-gradient-primary rounded-xl p-2">
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis type="number" dataKey="battery_capacity_kWh" name="Capacity" />
              <YAxis type="number" dataKey="range_km" name="Range" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={cleanedData} fill="#16a34a" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 5: Cell Architecture */}
      <div className="card bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
        <div className="flex items-baseline gap-3 mb-6">
          <h2 className="text-2xl font-bold text-primary">Cell Architecture</h2>
          <span className="text-3xl">🔬</span>
        </div>
        <p className="text-gray-600 mb-6">Relationship between cell count and battery capacity</p>
        <div className="h-80 bg-gradient-primary rounded-xl p-2">
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis type="number" dataKey="number_of_cells" name="Number of Cells" />
              <YAxis type="number" dataKey="battery_capacity_kWh" name="Capacity" />
              <Tooltip />
              <Scatter data={cleanedData} fill="#065f46" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}

export default NormalDashboard;
