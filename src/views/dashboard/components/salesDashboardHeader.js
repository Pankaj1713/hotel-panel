import React from "react";
import { Box, Typography, useMediaQuery, useTheme, Card } from "@mui/material";
import {
  FaUserAlt,
  FaBuilding,
  FaCalendarCheck,
  FaUsers,
} from "react-icons/fa";
import CountUp from "react-countup";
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
        transition: "transform 0.2s",
      }}
      onClick={onClick}
    >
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
        <Box sx={{ fontSize: 32, color: "#073A56", display: "flex" }}>
          {icon}
        </Box>
      </Box>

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

const ProjectDashboardHeader = ({ dashboardData }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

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
        icon={<FaUserAlt />}
        onClick={() => navigate("/app/users")}
      />

      {/* Changed to Calendar icon for Bookings */}
      <StatCard
        label="Total Bookings"
        value={dashboardData?.totalBookings}
        icon={<FaCalendarCheck />}
        // onClick={() => navigate("/app/payout")}
      />

      {/* Changed to Users (plural) icon for Hosts */}
      <StatCard
        label="Total Hosts"
        value={dashboardData?.totalHost}
        icon={<FaUsers />}
        // onClick={() => navigate("/app/payout")}
      />

      {/* Changed to Building icon for Properties */}
      <StatCard
        label="Total Properties"
        value={dashboardData?.totalProperties}
        icon={<FaBuilding />}
        // onClick={() => navigate("/app/payout")}
      />
    </Box>
  );
};

export default ProjectDashboardHeader;
