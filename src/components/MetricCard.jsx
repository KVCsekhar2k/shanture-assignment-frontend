import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
} from "@mui/material";
import { TrendingUp, ShoppingCart, People, MonetizationOn } from "@mui/icons-material";

export default function MetricCard({ title, value, subtitle, color = "primary.main", icon }) {
  // Map common icon keywords to MUI icons (you can extend this)
  const iconMap = {
    revenue: <MonetizationOn />,
    orders: <ShoppingCart />,
    customers: <People />,
    growth: <TrendingUp />,
  };

  return (
    <Card
      sx={{
        minWidth: 200,
        borderRadius: 3,
        boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
        background: `linear-gradient(135deg, ${color} 30%, rgba(0,0,0,0.05) 100%)`,
        color: "white",
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="subtitle2" sx={{ opacity: 0.85 }}>
              {title}
            </Typography>
            <Typography variant="h5" fontWeight={700}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              color: "white",
              width: 40,
              height: 40,
            }}
          >
            {icon ? iconMap[icon] || icon : <TrendingUp />}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
}
