import React from "react";
import { SearchOff as SearchOffIcon } from "@mui/icons-material";
import { Box, Stack, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import {
  accentGradient,
  accentTextGradient,
  bgDeep,
  bgElevated,
  borderSubtle,
  textMuted,
  textSecondary,
} from "../constants/colors";

const NotFound = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: `radial-gradient(ellipse at top, rgba(124, 92, 252, 0.1), transparent 55%), ${bgDeep}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <Stack
        alignItems="center"
        spacing={2}
        justifyContent="center"
        textAlign="center"
        sx={{
          padding: { xs: "2rem", sm: "3rem 4rem" },
          borderRadius: "1.25rem",
          backgroundColor: bgElevated,
          boxShadow: "0 16px 48px rgba(0, 0, 0, 0.4)",
          border: `1px solid ${borderSubtle}`,
        }}
      >
        <SearchOffIcon sx={{ fontSize: "4.5rem", color: textMuted }} />
        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            letterSpacing: "-0.03em",
            background: accentTextGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </Typography>
        <Typography variant="h6" sx={{ color: textSecondary }}>
          This page doesn't exist
        </Typography>
        <Typography variant="body2" sx={{ color: textMuted, maxWidth: "22rem" }}>
          The link may be broken, or the page may have been moved. Let's get you
          back to your chats.
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          sx={{
            mt: 1,
            background: accentGradient,
            color: "#fff",
            fontWeight: 700,
            paddingX: 3,
            paddingY: 1,
            borderRadius: "0.75rem",
            boxShadow: "0 4px 16px rgba(124, 92, 252, 0.35)",
            ":hover": {
              background: accentGradient,
              opacity: 0.92,
            },
          }}
        >
          Back to chats
        </Button>
      </Stack>
    </Box>
  );
};

export default NotFound;
