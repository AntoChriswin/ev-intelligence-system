import { useState, useMemo } from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function InteractiveDashboard({ data }) {

  // ================================
  // Clean Data
  // ================================
  const cleanedData = data
    .filter(item =>
      item &&
      item.battery_capacity_kWh &&
      item.range_km
    )
    .map(item => ({
      ...item,
      battery_capacity_kWh: Number(item.battery_capacity_kWh),
      range_km: Number(item.range_km),
      efficiency_wh_per_km: Number(item.efficiency_wh_per_km),
      fast_charging_power_kw_dc: Number(item.fast_charging_power_kw_dc)
    }));

  if (!cleanedData.length) {
    return <p className="text-primary text-lg">Loading Data...</p>;
  }

  // ================================
  // Unique Brands
  // ================================
  const brands = [...new Set(cleanedData.map(item => item.brand))];

  const [selectedBrand, setSelectedBrand] = useState("All");

  const minCapacity = Math.min(...cleanedData.map(d => d.battery_capacity_kWh));
  const maxCapacity = Math.max(...cleanedData.map(d => d.battery_capacity_kWh));

  const [capacityRange, setCapacityRange] = useState([minCapacity, maxCapacity]);

  const [selectedVehicle, setSelectedVehicle] = useState(null);

  // ================================
  // Filtered Data
  // ================================
  const filteredData = useMemo(() => {
    return cleanedData.filter(item => {
      const brandMatch =
        selectedBrand === "All" || item.brand === selectedBrand;

      const capacityMatch =
        item.battery_capacity_kWh >= capacityRange[0] &&
        item.battery_capacity_kWh <= capacityRange[1];

      return brandMatch && capacityMatch;
    });
  }, [cleanedData, selectedBrand, capacityRange]);

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-primary">Module Navigation</h3>
          <div className="text-xs text-gray-500">Battery · Range · Adoption</div>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-primary text-white rounded-lg text-sm">Battery</button>
          <button className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Range</button>
          <button className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Adoption</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-semibold text-primary mb-6">
          1️⃣ Dynamic Battery Capacity Explorer
        </h2>

        {/* ============================= */}
        {/* Filters */}
        {/* ============================= */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">

          {/* Brand Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Brand
            </label>
            <select
              className="w-full border rounded p-2 bg-white"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="All">All</option>
              {brands.map((brand, index) => (
                <option key={index} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Min Capacity */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Min Capacity (kWh)
            </label>
            <input
              type="range"
              min={minCapacity}
              max={maxCapacity}
              value={capacityRange[0]}
              onChange={(e) =>
                setCapacityRange([
                  Number(e.target.value),
                  capacityRange[1]
                ])
              }
              className="w-full accent-primary"
            />
            <p className="text-sm text-gray-600">
              {capacityRange[0]} kWh
            </p>
          </div>

          {/* Max Capacity */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Max Capacity (kWh)
            </label>
            <input
              type="range"
              min={minCapacity}
              max={maxCapacity}
              value={capacityRange[1]}
              onChange={(e) =>
                setCapacityRange([
                  capacityRange[0],
                  Number(e.target.value)
                ])
              }
              className="w-full accent-primary"
            />
            <p className="text-sm text-gray-600">
              {capacityRange[1]} kWh
            </p>
          </div>

        </div>

        {/* ============================= */}
        {/* Scatter Chart */}
        {/* ============================= */}
        <div className="h-96 rounded-lg overflow-hidden border border-gray-100">
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid />
              <XAxis
                type="number"
                dataKey="battery_capacity_kWh"
                name="Capacity"
              />
              <YAxis
                type="number"
                dataKey="range_km"
                name="Range"
              />
              <Tooltip />
              <Scatter
                data={filteredData}
                fill="#16a34a"
                onClick={(data) => setSelectedVehicle(data)}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ============================= */}
      {/* Selected Vehicle Details */}
      {/* ============================= */}
      {selectedVehicle && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-primary mb-4">
            Selected Vehicle Details
          </h3>

          <div className="grid md:grid-cols-3 gap-4 text-sm">

            <div>
              <strong>Brand:</strong> {selectedVehicle.brand}
            </div>

            <div>
              <strong>Segment:</strong> {selectedVehicle.segment}
            </div>

            <div>
              <strong>Battery Capacity:</strong> {selectedVehicle.battery_capacity_kWh} kWh
            </div>

            <div>
              <strong>Range:</strong> {selectedVehicle.range_km} km
            </div>

            <div>
              <strong>Efficiency:</strong> {selectedVehicle.efficiency_wh_per_km} Wh/km
            </div>

            <div>
              <strong>Fast Charging:</strong> {selectedVehicle.fast_charging_power_kw_dc} kW
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default InteractiveDashboard;
