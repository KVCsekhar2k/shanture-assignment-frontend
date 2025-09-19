import React from "react";
import ReactECharts from "echarts-for-react";

export default function RevenueChart({ series = [] }) {
  const option = {
    title: { text: "Revenue Trend" },
    tooltip: { trigger: "axis" },
    xAxis: { type: "category", data: series.map(s => s.date) },
    yAxis: { type: "value" },
    series: [{ data: series.map(s => s.revenue), type: "line", smooth: true }],
  };

  return <ReactECharts option={option} style={{ height: 320 }} />;
}
