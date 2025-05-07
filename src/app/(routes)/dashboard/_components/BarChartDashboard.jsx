import React from "react";
import {
    Bar,
    BarChart,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
  } from "recharts";
  
  function BarChartDashboard({ budgetList }) {
    return (
      <div className="border rounded-2xl p-5 font-sans">
        <h2 className="font-semibold text-4xl text-pink-800 mb-4 font-serif">Activity</h2>
        <ResponsiveContainer width={"80%"} height={300}>
          <BarChart
            data={budgetList}
            margin={{
              top: 7,
            }}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="totalSpend" stackId="a" fill="#f6339a" />
            <Bar dataKey="amount" stackId="a" fill="#fccee8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
  
  export default BarChartDashboard;