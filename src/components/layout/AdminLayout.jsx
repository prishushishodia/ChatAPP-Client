import React, { useState } from 'react'
import {
  Close as CloseIcon,
  Dashboard as DashboardIcon,
  ExitToApp as ExitToAppIcon,
  Groups as GroupsIcon,
  ManageAccounts as ManageAccountsIcon,
  Menu as MenuIcon,
  Message as MessageIcon,
} from "@mui/icons-material";
import { Box, Drawer, Grid2 as Grid, IconButton, Stack, Typography, styled } from '@mui/material'
import { Link as LinkComponent, Navigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { adminLogout } from "../../redux/thunk/admin";
import {
  accent,
  accentSoft,
  accentTextGradient,
  bgDeep,
  bgHover,
  bgSurface,
  borderSubtle,
  textSecondary,
} from '../../constants/colors';

const Link = styled(LinkComponent)`
  text-decoration: none;
  border-radius: 0.75rem;
  padding: 0.75rem 1.25rem;
  color: ${textSecondary};
  transition: background-color 0.2s ease, color 0.2s ease;
  &:hover {
    color: #fff;
    background-color: ${bgHover};
  }
`;

const adminTabs = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <DashboardIcon fontSize="small" />,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: <ManageAccountsIcon fontSize="small" />,
  },
  {
    name: "Chats",
    path: "/admin/chats",
    icon: <GroupsIcon fontSize="small" />,
  },
  {
    name: "Messages",
    path: "/admin/messages",
    icon: <MessageIcon fontSize="small" />,
  },
];

const Sidebar = ({ w = "100%" }) => {

  const location = useLocation();
  const dispatch = useDispatch();

  const logoutHandler = () => {
    dispatch(adminLogout());
  };

  return (
    <Stack
      width={w}
      direction="column"
      p="2rem 1.5rem"
      spacing="2rem"
      sx={{ bgcolor: bgSurface, height: "100%", minHeight: "100vh", borderRight: `1px solid ${borderSubtle}` }}
    >
      <Stack spacing={0.25}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            letterSpacing: "-0.02em",
            background: accentTextGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Threads
        </Typography>
        <Typography variant="caption" sx={{ color: textSecondary, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Admin panel
        </Typography>
      </Stack>

      <Stack spacing="0.375rem">
        {adminTabs.map((tab) => (
          <Link
            key={tab.path}
            to={tab.path}
            sx={
              location.pathname === tab.path
                ? {
                    bgcolor: accentSoft,
                    color: "#fff",
                    borderLeft: `3px solid ${accent}`,
                    ":hover": { bgcolor: accentSoft, color: "#fff" },
                  }
                : { borderLeft: "3px solid transparent" }
            }
          >
            <Stack direction="row" alignItems="center" spacing="0.875rem">
              {tab.icon}
              <Typography variant="body2" fontWeight={600}>{tab.name}</Typography>
            </Stack>
          </Link>
        ))}

        <Link onClick={logoutHandler} sx={{ borderLeft: "3px solid transparent", cursor: "pointer" }}>
          <Stack direction="row" alignItems="center" spacing="0.875rem">
            <ExitToAppIcon fontSize="small" />
            <Typography variant="body2" fontWeight={600}>Log out</Typography>
          </Stack>
        </Link>
      </Stack>
    </Stack>
  )
}

const AdminLayout = ({ children }) => {

  const { isAdmin } = useSelector((state) => state.auth);

  const [isMobile, setIsMobile] = useState(false)

  const handleMobile = () => {
    setIsMobile((prev) => !prev)
  }

  const handleClose = () => {
    setIsMobile(false)
  }

  if (!isAdmin) return <Navigate to="/admin" />;

  return (
    <Grid container minHeight="100vh" sx={{ bgcolor: bgDeep }}>
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          right: "1rem",
          top: "1rem",
          zIndex: 10,
        }}
      >
        <IconButton onClick={handleMobile} sx={{ color: textSecondary }}>
          {isMobile ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      <Grid size={{ md: 4, lg: 3 }} sx={{ display: { xs: "none", md: "block" } }}>
        <Sidebar />
      </Grid>

      <Grid
        size={{ xs: 12, md: 8, lg: 9 }}
        sx={{
          bgcolor: bgDeep,
        }}
      >
        {children}
      </Grid>

      <Drawer
        open={isMobile}
        onClose={handleClose}
        PaperProps={{ sx: { bgcolor: bgSurface, backgroundImage: "none" } }}
      >
        <Sidebar w="60vw" />
      </Drawer>
    </Grid>
  )
}

export default AdminLayout
