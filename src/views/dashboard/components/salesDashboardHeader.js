import React from "react";
import { Box, Typography, useMediaQuery, useTheme, Card } from "@mui/material";
import { FaPoundSign, FaUserAlt } from "react-icons/fa";
import { RiAdvertisementFill } from "react-icons/ri";
import { GiMedal, GiAchievement } from "react-icons/gi";
import CountUp from "react-countup";
import { use } from "react";
import { useNavigate } from "react-router-dom";

const StatCard = ({ label, value, icon, onClick }) => {
  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 320,
        minHeight: 120,
        borderRadius: 3,
        p: 2,
        boxShadow: 2,
        display: "flex",
        alignItems: "center",
        backgroundColor: "#fff",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      {/* Icon Section */}
      <Box
        sx={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          backgroundColor: "#e8f1f2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mr: 2,
        }}
      >
        <Box sx={{ fontSize: 32, color: "#000" }}>{icon}</Box>
      </Box>

      {/* Value and Label Section */}
      <Box>
        <Typography variant="h4" sx={{ fontWeight: "bold", lineHeight: 1.2 }}>
          <CountUp end={value || 0} duration={1.2} separator="," />
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{ mt: 0.5, color: "#666", fontWeight: 500 }}
        >
          {label}
        </Typography>
      </Box>
    </Card>
  );
};

const ProjectDashboardHeader = ({ dashboardData, revenueData }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const revenue = revenueData?.[0] || {};

  const totalRevenue =
    revenue?.advertisement + revenue?.basic + revenue?.premium;

  return (
    <Box
      display="flex"
      flexWrap="wrap"
      justifyContent={isMobile ? "center" : "flex-start"}
      gap={3}
      mt={2}
    >
      <StatCard
        label="Total Users"
        value={dashboardData?.totalUsers}
        icon={<FaUserAlt size={32} />}
        onClick={() => navigate("/app/users")}
      />
      <StatCard
        label="Total Revenue"
        value={totalRevenue}
        icon={<FaPoundSign size={32} />}
        onClick={() => navigate("/app/payout")}
      />

      {/* Revenue Breakdown */}
      <StatCard
        label="Ad Revenue"
        value={revenue?.advertisement}
        icon={<RiAdvertisementFill size={32} />}
        onClick={() => navigate("/app/payout")}
      />
      <StatCard
        label="Basic Plan Revenue"
        value={revenue?.basic}
        icon={<GiMedal size={32} />}
        onClick={() => navigate("/app/payout")}
      />
      <StatCard
        label="Premium Plan Revenue"
        value={revenue?.premium}
        icon={<GiAchievement size={32} />}
        onClick={() => navigate("/app/payout")}
      />
    </Box>
  );
};

export default ProjectDashboardHeader;
