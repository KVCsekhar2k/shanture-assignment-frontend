import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button } from "@mui/material";

export default function DateRangeSelector({ startDate, endDate, setStartDate, setEndDate, onApply }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <div>
        <label>Start</label>
        <DatePicker selected={startDate} onChange={(d) => setStartDate(d)} selectsStart startDate={startDate} endDate={endDate} />
      </div>
      <div>
        <label>End</label>
        <DatePicker selected={endDate} onChange={(d) => setEndDate(d)} selectsEnd startDate={startDate} endDate={endDate} />
      </div>
      <Button variant="contained" onClick={onApply}>Apply</Button>
    </div>
  );
}
