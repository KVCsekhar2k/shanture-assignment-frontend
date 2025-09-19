import React from "react";
import ReactECharts from "echarts-for-react";

export default function TopProductsChart({ data = [] }) {
  const names = data.map(d => d.name);
  const values = data.map(d => d.value);
  const option = {
    title: { text: "Top Products" },
    tooltip: {},
    xAxis: { type: "category", data: names },
    yAxis: { type: "value" },
    series: [{ type: "bar", data: values }],
  };
  return <ReactECharts option={option} style={{ height: 300 }} />;
}
