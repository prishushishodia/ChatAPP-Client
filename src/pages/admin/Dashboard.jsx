import {
  Group as GroupIcon,
  Message as MessageIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import {
  Box,
  Container,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import moment from "moment";
import React from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { DoughnutChart, LineChart } from "../../components/specific/Charts";
import { useErrors } from "../../hooks/hooks";
import { useGetStatsQuery } from "../../redux/api/api";
import {
  accentSoft,
  bgElevated,
  bgSurface,
  borderSubtle,
  accent,
  textPrimary,
  textSecondary,
} from "../../constants/colors";

const Dashboard = () => {
  const { isLoading, data, error, isError } = useGetStatsQuery("");
  const { stats } = data || {};

  useErrors([{ isError, error }]);

  const Appbar = (
    <Paper
      elevation={0}
      sx={{
        padding: "1.5rem 2rem",
        margin: "2rem 0",
        borderRadius: "1rem",
        bgcolor: bgSurface,
        backgroundImage: "none",
        border: `1px solid ${borderSubtle}`,
      }}
    >
      <Stack direction="row" alignItems="center" spacing="1rem">
        <Stack>
          <Typography variant="h5" fontWeight={700} color={textPrimary} letterSpacing="-0.01em">
            Dashboard
          </Typography>
          <Typography variant="body2" sx={{ color: textSecondary }}>
            Overview of users, chats and messages
          </Typography>
        </Stack>

        <Box flexGrow={1} />

        <Typography
          display={{ xs: "none", lg: "block" }}
          variant="body2"
          sx={{ color: textSecondary }}
        >
          {moment().format("dddd, D MMMM YYYY")}
        </Typography>
      </Stack>
    </Paper>
  );

  const Widgets = (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing="1.5rem"
      justifyContent="space-between"
      alignItems="center"
      margin="2rem 0"
    >
      <Widget title="Users" value={stats?.usersCount} Icon={<PersonIcon />} />
      <Widget title="Chats" value={stats?.totalChatsCount} Icon={<GroupIcon />} />
      <Widget title="Messages" value={stats?.messagesCount} Icon={<MessageIcon />} />
    </Stack>
  );

  return (
    <AdminLayout>
      <Box sx={{ minHeight: "100vh", padding: { xs: "1rem", md: "0 2rem" } }}>
        {isLoading ? (
          <Stack spacing={2} padding="2rem 0">
            <Skeleton variant="rounded" height="6rem" sx={{ bgcolor: bgElevated, borderRadius: "1rem" }} />
            <Skeleton variant="rounded" height="22rem" sx={{ bgcolor: bgElevated, borderRadius: "1rem" }} />
            <Skeleton variant="rounded" height="8rem" sx={{ bgcolor: bgElevated, borderRadius: "1rem" }} />
          </Stack>
        ) : (
          <Container component="main" disableGutters>
            {Appbar}

            <Stack
              direction={{ xs: "column", lg: "row" }}
              flexWrap="wrap"
              justifyContent="center"
              alignItems={{ xs: "center", lg: "stretch" }}
              sx={{ gap: "1.5rem" }}
            >
              <Paper
                elevation={0}
                sx={{
                  padding: "1.5rem 2rem",
                  borderRadius: "1rem",
                  width: "100%",
                  maxWidth: "42rem",
                  bgcolor: bgSurface,
                  backgroundImage: "none",
                  border: `1px solid ${borderSubtle}`,
                }}
              >
                <Typography margin="0 0 1.5rem" variant="h6" fontWeight={700} color={textPrimary}>
                  Messages — last 7 days
                </Typography>

                <LineChart value={stats?.messagesChart || []} />
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  padding: "1rem",
                  borderRadius: "1rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: { xs: "100%", sm: "50%" },
                  position: "relative",
                  maxWidth: "22rem",
                  bgcolor: bgSurface,
                  backgroundImage: "none",
                  border: `1px solid ${borderSubtle}`,
                }}
              >
                <DoughnutChart
                  labels={["Direct chats", "Group chats"]}
                  value={[
                    stats?.totalChatsCount - stats?.groupsCount || 0,
                    stats?.groupsCount || 0,
                  ]}
                />

                <Stack
                  position="absolute"
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  spacing="0.5rem"
                  width="100%"
                  height="100%"
                >
                  <GroupIcon sx={{ color: accent }} />
                  <Typography variant="body2" sx={{ color: textSecondary }}>vs</Typography>
                  <PersonIcon sx={{ color: accent }} />
                </Stack>
              </Paper>
            </Stack>

            {Widgets}
          </Container>
        )}
      </Box>
    </AdminLayout>
  );
};

const Widget = ({ title, value, Icon }) => (
  <Paper
    elevation={0}
    sx={{
      padding: "1.5rem",
      borderRadius: "1rem",
      width: "100%",
      maxWidth: "20rem",
      bgcolor: bgSurface,
      backgroundImage: "none",
      border: `1px solid ${borderSubtle}`,
    }}
  >
    <Stack direction="row" spacing="1rem" alignItems="center">
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: "0.75rem",
          bgcolor: accentSoft,
          color: accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {Icon}
      </Box>
      <Stack>
        <Typography variant="h5" fontWeight={800} color={textPrimary}>
          {value ?? 0}
        </Typography>
        <Typography variant="body2" sx={{ color: textSecondary }}>
          {title}
        </Typography>
      </Stack>
    </Stack>
  </Paper>
);

export default Dashboard;
