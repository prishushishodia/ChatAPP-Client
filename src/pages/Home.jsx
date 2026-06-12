import React from "react";
import AppLayout from "../components/layout/AppLayout";
import { Box, Stack, Typography } from "@mui/material";
import {
  ForumOutlined as ForumOutlinedIcon,
  SearchOutlined as SearchOutlinedIcon,
  GroupAddOutlined as GroupAddOutlinedIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import {
  accentSoft,
  accentTextGradient,
  bgDeep,
  bgElevated,
  borderSubtle,
  textPrimary,
  textSecondary,
} from "../constants/colors";

const tips = [
  {
    icon: <SearchOutlinedIcon fontSize="small" />,
    text: "Use Search to find people and send friend requests",
  },
  {
    icon: <GroupAddOutlinedIcon fontSize="small" />,
    text: "Create a group and chat with everyone at once",
  },
  {
    icon: <ForumOutlinedIcon fontSize="small" />,
    text: "Pick a conversation from the sidebar to jump back in",
  },
];

const Home = () => {
  return (
    <Box
      bgcolor={bgDeep}
      height="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      px={3}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Box
          sx={{
            backgroundColor: bgElevated,
            borderRadius: "1.25rem",
            padding: { xs: "2rem", sm: "3rem" },
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
            border: `1px solid ${borderSubtle}`,
            maxWidth: "520px",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              background: accentTextGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              mb: 1,
            }}
          >
            Welcome to Threads
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: textSecondary,
              mb: 3,
            }}
          >
            Fast, simple, real-time messaging — your chats stay in sync
            everywhere.
          </Typography>

          <Stack spacing={1.5} textAlign="left">
            {tips.map((tip, index) => (
              <Stack
                key={index}
                direction="row"
                spacing={1.5}
                alignItems="center"
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "0.6rem",
                    bgcolor: accentSoft,
                    color: textPrimary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {tip.icon}
                </Box>
                <Typography variant="body2" sx={{ color: textSecondary }}>
                  {tip.text}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </motion.div>
    </Box>
  );
};

export default AppLayout()(Home);
