import { useMemo } from "react";
import {
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

function Module2NormalDashboard({ data }) {

  // ================================
  // Clean Data
  // ================================
  const cleanedData = data
    .filter(item => item && item.range_km)
    .map(item => ({
      ...item,
      range_km: Number(item.range_km),
      battery_capacity_kWh: Number(item.battery_capacity_kWh),
      efficiency_wh_per_km: Number(item.efficiency_wh_per_km),
      acceleration_0_100_s: Number(item.acceleration_0_100_s),
      torque_nm: Number(item.torque_nm),
      top_speed_kmh: Number(item.top_speed_kmh)
    }));

  if (!cleanedData.length) {
    return <p className="text-primary text-lg">Loading Data...</p>;
  }

  // ================================
  // 1️⃣ Best Performance by Body Type
  // ================================
  const bodyTypeStats = useMemo(() => {
    const grouped = {};

    cleanedData.forEach(item => {
      const type = item.car_body_type;

      if (!grouped[type]) {
        grouped[type] = {
          bestRange: 0,
          bestCapacity: 0,
          bestEfficiency: Infinity,
          bestTopSpeed: 0
        };
      }

      grouped[type].bestRange = Math.max(
        grouped[type].bestRange,
        item.range_km
      );

      grouped[type].bestCapacity = Math.max(
        grouped[type].bestCapacity,
        item.battery_capacity_kWh
      );

      grouped[type].bestEfficiency = Math.min(
        grouped[type].bestEfficiency,
        item.efficiency_wh_per_km
      );

      grouped[type].bestTopSpeed = Math.max(
        grouped[type].bestTopSpeed,
        item.top_speed_kmh
      );
    });

    return Object.keys(grouped).map(type => ({
      car_body_type: type,
      ...grouped[type]
    }));
  }, [cleanedData]);

  // ================================
  // 2️⃣ Average Range by Body Type
  // ================================
  const avgRangeByBodyType = useMemo(() => {
    const grouped = {};

    cleanedData.forEach(item => {
      if (!grouped[item.car_body_type]) {
        grouped[item.car_body_type] = { total: 0, count: 0 };
      }

      grouped[item.car_body_type].total += item.range_km;
      grouped[item.car_body_type].count += 1;
    });

    return Object.keys(grouped).map(type => ({
      car_body_type: type,
      avgRange: (
        grouped[type].total / grouped[type].count
      ).toFixed(2)
    }));
  }, [cleanedData]);

  // ================================
  // 3️⃣ Scatter Grouping by Body Type
  // ================================
  const bodyTypes = [...new Set(cleanedData.map(item => item.car_body_type))];

  const colorPalette = [
    "#16a34a", "#065f46", "#15803d",
    "#22c55e", "#10b981", "#059669",
    "#047857", "#34d399", "#4ade80"
  ];

  const bodyTypeColors = {};
  bodyTypes.forEach((type, index) => {
    bodyTypeColors[type] =
      colorPalette[index % colorPalette.length];
  });

  const groupedScatter = bodyTypes.map(type => ({
    type,
    data: cleanedData.filter(
      item => item.car_body_type === type
    )
  }));

  // ================================
  // Custom Tooltip for Line Chart
  // ================================
  const LineTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <div className="bg-white p-3 border rounded shadow text-sm">
          <p className="font-semibold text-primary">
            {point.car_body_type}
          </p>
          <p>Average Range: {point.avgRange} km</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-12">

      {/* ============================= */}
      {/* Best Performance Section */}
      {/* ============================= */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold text-primary mb-4">
          Best Performance by Car Body Type
        </h2>

        <div className="grid md:grid-cols-3 gap-6 text-sm">
          {bodyTypeStats.map((item, index) => (
            <div
              key={index}
              className="border rounded p-4 bg-lightGreen space-y-1"
            >
              <p className="font-semibold text-primary text-base">
                {item.car_body_type}
              </p>

              <p>Best Range: {item.bestRange} km</p>
              <p>Best Capacity: {item.bestCapacity} kWh</p>
              <p>Best Efficiency: {item.bestEfficiency} Wh/km</p>
              <p>Best Top Speed: {item.bestTopSpeed} km/h</p>
            </div>
          ))}
        </div>
      </div>

      {/* ============================= */}
      {/* Average Range Line Chart */}
      {/* ============================= */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold text-primary mb-4">
          Average Range Analysis (By Car Body Type)
        </h2>

        <div className="h-80">
          <ResponsiveContainer>
            <LineChart data={avgRangeByBodyType}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="car_body_type" />
              <YAxis />
              <Tooltip content={<LineTooltip />} />
              <Line
                type="monotone"
                dataKey="avgRange"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ============================= */}
      {/* Driving Behavior Scatter */}
      {/* ============================= */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold text-primary mb-4">
          Driving Behavior Impact on Range
          (Grouped by Car Body Type)
        </h2>

        <div className="h-96">
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid />
              <XAxis
                type="number"
                dataKey="acceleration_0_100_s"
                name="Acceleration"
              />
              <YAxis
                type="number"
                dataKey="range_km"
                name="Range"
              />
              <Tooltip />
              <Legend />

              {groupedScatter.map((group, index) => (
                <Scatter
                  key={index}
                  name={group.type}
                  data={group.data}
                  fill={bodyTypeColors[group.type]}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}

export default Module2NormalDashboard;
