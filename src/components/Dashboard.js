import React from "react";

const Dashboard = () => {
  return (
    <div className="container">
      <h1>📊 Analytics Dashboard</h1>
      
      <div className="grid grid-2">
        <div className="card">
          <h2>Sales Overview</h2>
          <p>Placeholder for sales chart</p>
          <div style={{ height: "200px", background: "#e2e8f0", borderRadius: "12px" }} />
        </div>

        <div className="card">
          <h2>User Growth</h2>
          <p>Placeholder for user chart</p>
          <div style={{ height: "200px", background: "#e2e8f0", borderRadius: "12px" }} />
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: "24px" }}>
        <div className="card">
          <h2>Recent Reports</h2>
          <ul>
            <li>Report A – Completed ✅</li>
            <li>Report B – Pending ⏳</li>
            <li>Report C – Failed ❌</li>
          </ul>
        </div>

        <div className="card">
          <h2>Generate New Report</h2>
          <button className="button">Generate Report</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
