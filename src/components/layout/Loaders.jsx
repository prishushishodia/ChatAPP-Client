import React from "react";
import { Skeleton, Stack, Grid } from "@mui/material";
import { BouncingSkeleton } from "../styles/StyledComponent";
import { accent, bgDeep, bgElevated } from "../../constants/colors";

// Loader for full layout — when chats/groups are still loading
const LayoutLoader = () => {
  return (
    <Grid
      container
      height="calc(100vh - 4rem)"
      spacing={2}
      sx={{ bgcolor: bgDeep }}
    >
      {/* Left Sidebar Skeleton */}
      <Grid
        item
        sm={4}
        md={3}
        sx={{ display: { xs: "none", sm: "block" } }}
        height="100%"
      >
        <Stack spacing={1.5} sx={{ p: 2 }}>
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rounded"
              height="3.5rem"
              sx={{ bgcolor: bgElevated, borderRadius: "0.75rem" }}
            />
          ))}
        </Stack>
      </Grid>

      {/* Chat Window Skeleton */}
      <Grid item xs={12} sm={8} md={5} lg={6} height="100%">
        <Stack spacing={2} sx={{ p: 2 }}>
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rounded"
              height="4.5rem"
              width={index % 2 === 0 ? "65%" : "55%"}
              sx={{
                bgcolor: bgElevated,
                borderRadius: "1rem",
                alignSelf: index % 2 === 0 ? "flex-start" : "flex-end",
              }}
            />
          ))}
        </Stack>
      </Grid>

      {/* Right Sidebar Skeleton */}
      <Grid
        item
        md={4}
        lg={3}
        sx={{ display: { xs: "none", md: "block" } }}
        height="100%"
      >
        <Stack spacing={2} sx={{ p: 3, alignItems: "center" }}>
          <Skeleton
            variant="circular"
            width="9rem"
            height="9rem"
            sx={{ bgcolor: bgElevated }}
          />
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rounded"
              height="2.5rem"
              width="80%"
              sx={{ bgcolor: bgElevated, borderRadius: "0.75rem" }}
            />
          ))}
        </Stack>
      </Grid>
    </Grid>
  );
};

// Skeleton for the chat list sidebar
const ChatListSkeleton = () => (
  <Stack spacing={1.5} sx={{ p: 2 }}>
    {Array.from({ length: 8 }).map((_, index) => (
      <Stack key={index} direction="row" spacing={1.5} alignItems="center">
        <Skeleton
          variant="circular"
          width="3rem"
          height="3rem"
          sx={{ bgcolor: bgElevated, flexShrink: 0 }}
        />
        <Skeleton
          variant="rounded"
          height="1.25rem"
          width="60%"
          sx={{ bgcolor: bgElevated, borderRadius: "0.5rem" }}
        />
      </Stack>
    ))}
  </Stack>
);

// Loader shown when someone is typing
const TypingLoader = () => {
  return (
    <Stack
      spacing={0.5}
      direction="row"
      p={0.75}
      alignSelf="flex-start"
      alignItems="center"
      sx={{
        bgcolor: bgElevated,
        borderRadius: "1rem",
        px: 1.5,
      }}
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <BouncingSkeleton
          key={index}
          variant="circular"
          width={8}
          height={8}
          sx={{
            bgcolor: accent,
            animationDelay: `${0.1 + index * 0.15}s`,
          }}
        />
      ))}
    </Stack>
  );
};

export default LayoutLoader;
export { TypingLoader, ChatListSkeleton };
