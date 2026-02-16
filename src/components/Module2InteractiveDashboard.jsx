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
import Plot from "react-plotly.js";

function Module2InteractiveDashboard({ data }) {

  // ================================
  // Clean Data
  // ================================
  const cleanedData = data
    .filter(item => item && item.range_km)
    .map(item => ({
      ...item,
      range_km: Number(item.range_km),
      efficiency_wh_per_km: Number(item.efficiency_wh_per_km),
      battery_capacity_kWh: Number(item.battery_capacity_kWh),
      seats: Number(item.seats)
    }));

  if (!cleanedData.length) {
    return <p className="text-primary text-lg">Loading Data...</p>;
  }

  // ================================
  // Body Type Dropdown
  // ================================
  const bodyTypes = [
    ...new Set(cleanedData.map(item => item.car_body_type))
  ];

  const [selectedBodyType, setSelectedBodyType] = useState(
    bodyTypes[0]
  );

  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const filteredData = useMemo(() => {
    return cleanedData.filter(
      item => item.car_body_type === selectedBodyType
    );
  }, [cleanedData, selectedBodyType]);

  // ================================
  // Brand Coloring
  // ================================
  const brands = [
    ...new Set(filteredData.map(item => item.brand))
  ];

  const colorPalette = [
    "#2563eb", "#dc2626", "#7c3aed",
    "#ea580c", "#0891b2", "#9333ea",
    "#be123c", "#0f766e", "#c2410c",
    "#1d4ed8", "#047857", "#b91c1c"
  ];

  const brandColors = {};
  brands.forEach((brand, index) => {
    brandColors[brand] =
      colorPalette[index % colorPalette.length];
  });

  const groupedByBrand = brands.map(brand => ({
    brand,
    data: filteredData.filter(
      item => item.brand === brand
    )
  }));

  // ================================
  // Tooltip
  // ================================
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;

      return (
        <div className="bg-white p-3 border rounded shadow text-sm">
          <p className="font-semibold text-primary">
            {d.brand}
          </p>
          <p>Segment: {d.segment}</p>
          <p>Seats: {d.seats}</p>
          <p>Drivetrain: {d.drivetrain}</p>
          <p>Efficiency: {d.efficiency_wh_per_km} Wh/km</p>
          <p>Range: {d.range_km} km</p>
        </div>
      );
    }
    return null;
  };

  // ================================
  // Plotly Boxplot Data
  // ================================
  const boxPlotData = bodyTypes.map(type => {
    const cars = cleanedData.filter(
      d => d.car_body_type === type
    );

    return {
      x: cars.map(() => type),
      y: cars.map(d => d.efficiency_wh_per_km),
      type: "box",
      name: type,
      boxpoints: "all",
      jitter: 0.3,
      pointpos: -1.8,
      text: cars.map(d =>
        `Brand: ${d.brand}<br>
         Model: ${d.model}<br>
         Body Type: ${d.car_body_type}<br>
         Consumption: ${d.efficiency_wh_per_km} Wh/km`
      ),
      hoverinfo: "text"
    };
  });

  return (
    <div className="space-y-12">

      {/* ============================= */}
      {/* Scatter Explorer */}
      {/* ============================= */}
      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-semibold text-primary mb-6">
          Range vs Efficiency Explorer
        </h2>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Select Car Body Type
          </label>

          <select
            className="border rounded p-2 w-64"
            value={selectedBodyType}
            onChange={(e) =>
              setSelectedBodyType(e.target.value)
            }
          >
            {bodyTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="h-96">
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid />
              <XAxis
                type="number"
                dataKey="efficiency_wh_per_km"
              />
              <YAxis
                type="number"
                dataKey="range_km"
              />
              <Tooltip content={<CustomTooltip />} />

              {groupedByBrand.map((group, index) => (
                <Scatter
                  key={index}
                  data={group.data}
                  fill={brandColors[group.brand]}
                  onClick={(data) =>
                    setSelectedVehicle(data)
                  }
                />
              ))}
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

            <div><strong>Brand:</strong> {selectedVehicle.brand}</div>
            <div><strong>Segment:</strong> {selectedVehicle.segment}</div>
            <div><strong>Body Type:</strong> {selectedVehicle.car_body_type}</div>
            <div><strong>Seats:</strong> {selectedVehicle.seats}</div>
            <div><strong>Drivetrain:</strong> {selectedVehicle.drivetrain}</div>
            <div><strong>Battery:</strong> {selectedVehicle.battery_capacity_kWh} kWh</div>
            <div><strong>Efficiency:</strong> {selectedVehicle.efficiency_wh_per_km} Wh/km</div>
            <div><strong>Range:</strong> {selectedVehicle.range_km} km</div>

          </div>
        </div>
      )}

      {/* ============================= */}
      {/* TRUE Boxplot */}
      {/* ============================= */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold text-primary mb-6">
          Energy Consumption Distribution Across EV Body Types
        </h2>

        <Plot
          data={boxPlotData}
          layout={{
            xaxis: { title: "Car Body Type" },
            yaxis: { title: "Energy Consumption (Wh/km)" },
            showlegend: false,
            autosize: true
          }}
          style={{ width: "100%", height: "500px" }}
        />
      </div>

    </div>
  );
}

export default Module2InteractiveDashboard;
