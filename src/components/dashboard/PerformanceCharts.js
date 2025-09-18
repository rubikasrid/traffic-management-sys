"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function PerformanceCharts() {
  const [timeRange, setTimeRange] = useState("7d");

  const chartCommonOptions = {
    chart: {
      type: "line",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      animations: {
        enabled: true,
        easing: "easeinout",
      },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      labels: {
        style: {
          colors: "#64748b",
          fontSize: "12px",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#64748b",
        },
      },
    },
    colors: ["#10B981", "#3B82F6", "#8B5CF6"],
    grid: {
      borderColor: "#f1f1f1",
      strokeDashArray: 4,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (value) => `${value}%`,
      },
    },
  };

  const performanceSeries = [
    {
      name: "Vehicle Queue Reduction",
      data: [25, 28, 32, 28, 25, 28, 28],
    },
    {
      name: "Pedestrian Wait Time",
      data: [35, 38, 42, 38, 35, 38, 38],
    },
    {
      name: "Throughput Increase",
      data: [30, 35, 38, 35, 32, 35, 35],
    },
  ];

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900">
            Performance Analytics
          </h3>
          <p className="text-sm text-gray-500">System effectiveness metrics</p>
        </div>
        <select 
          className="rounded-md border-gray-300 text-sm"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>
      <div className="h-[300px]">
        <ReactApexChart
          options={chartCommonOptions}
          series={performanceSeries}
          type="line"
          height="100%"
        />
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-green-800">
            Vehicle Queue Reduction
          </h4>
          <p className="text-2xl font-semibold text-green-600">28%</p>
          <p className="text-sm text-green-700">Target: 10% (Exceeded)</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800">Avg. Wait Time</h4>
          <p className="text-2xl font-semibold text-blue-600">38s</p>
          <p className="text-sm text-blue-700">Target: &lt;45s (Achieved)</p>
        </div>
      </div>
    </div>
  );
}
