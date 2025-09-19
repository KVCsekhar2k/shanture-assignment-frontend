import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from "@mui/material";

export default function ReportsHistory({ reports = [], onLoadReport }) {
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Report Date</TableCell>
            <TableCell>Range</TableCell>
            <TableCell>Total Orders</TableCell>
            <TableCell>Total Revenue</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {reports.map(r => (
            <TableRow key={r._id}>
              <TableCell>{new Date(r.reportDate).toLocaleString()}</TableCell>
              <TableCell>{new Date(r.startDate).toLocaleDateString()} - {new Date(r.endDate).toLocaleDateString()}</TableCell>
              <TableCell>{r.totalOrders}</TableCell>
              <TableCell>{r.totalRevenue}</TableCell>
              <TableCell><Button size="small" onClick={() => onLoadReport(r)}>Load</Button></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
