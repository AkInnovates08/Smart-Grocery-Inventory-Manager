import React from "react";

import {
  Bar
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function DashboardChart({
  categoryStats
}) {

  const data = {

    labels: Object.keys(
      categoryStats || {}
    ),

    datasets: [
      {
        label:
          "Items by Category",

        data: Object.values(
          categoryStats || {}
        ),

        backgroundColor: [
          "#2563eb",
          "#16a34a",
          "#f59e0b",
          "#dc2626",
          "#9333ea",
          "#0891b2",
          "#ea580c"
        ],

        borderRadius: 8
      }
    ]
  };

  const options = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {
        display: true
      },

      title: {
        display: true,
        text: "Inventory Category Analytics"
      }

    }

  };

  return (

    <div className="chart-card">

      <div
        style={{
          height: "320px"
        }}
      >

        <Bar
          data={data}
          options={options}
        />

      </div>

    </div>

  );

}

export default DashboardChart;