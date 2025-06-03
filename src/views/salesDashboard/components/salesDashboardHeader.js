import React from "react";
import { Box, Typography, useMediaQuery, useTheme, Card } from "@mui/material";
import { MdAttachMoney } from "react-icons/md";
import { FaUserAlt } from "react-icons/fa";

import CountUp from "react-countup";

const StatCard = ({ label, value, icon }) => {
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
      }}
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

// Dashboard Container
const ProjectDashboardHeader = ({ dashboardData }) => {
  console.log({ dashboardData });
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      display="flex"
      flexWrap="wrap"
      justifyContent={isMobile ? "center" : "flex-start"}
      gap={3}
      mt={4}
    >
      <StatCard
        label="Total Users"
        value={dashboardData?.totalUsers}
        icon={<FaUserAlt size={32} />}
      />
      <StatCard
        label="Total Revenue"
        value={dashboardData?.revenue}
        icon={<MdAttachMoney size={32} />}
      />
    </Box>
  );
};

export default ProjectDashboardHeader;
