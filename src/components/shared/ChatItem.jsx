import { Box, Typography } from "@mui/material";
import { Link } from "../styles/StyledComponent";
import Stack from "@mui/material/Stack";
import { memo } from "react";
import AvatarCard from "./AvatarCard";
import { motion } from "framer-motion";
import {
  accent,
  accentSoft,
  online as onlineColor,
  textPrimary,
  textSecondary,
} from "../../constants/colors";

const ChatItem = ({
  avatar = [],
  name,
  _id,
  groupChat = false,
  sameSender,
  isOnline,
  newMessageAlert,
  index = 0,
  handleDeleteChat,
}) => {
  return (
    <Link
      to={`/chat/${_id}`}
      sx={{
        display: "block",
        textDecoration: "none",
      }}
      onContextMenu={(e) => handleDeleteChat(e, _id, groupChat)}
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.04 * index }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.875rem",
          backgroundColor: sameSender ? accentSoft : "transparent",
          borderLeft: sameSender ? `3px solid ${accent}` : "3px solid transparent",
          color: textPrimary,
          padding: "0.75rem 1rem",
          margin: "0.125rem 0.5rem",
          borderRadius: "0.75rem",
          cursor: "pointer",
          position: "relative",
          transition: "background-color 0.2s ease",
        }}
      >
        <Box position="relative" flexShrink={0}>
          <AvatarCard avatar={avatar} />
          {isOnline && (
            <Box
              sx={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                backgroundColor: onlineColor,
                border: "2px solid #10141C",
                position: "absolute",
                right: "0.4rem",
                bottom: "0.1rem",
              }}
            />
          )}
        </Box>

        <Stack spacing={0.2} flexGrow={1} minWidth={0}>
          <Typography fontWeight={600} noWrap sx={{ color: textPrimary }}>
            {name}
          </Typography>

          {newMessageAlert ? (
            <Typography variant="caption" sx={{ color: accent, fontWeight: 600 }}>
              {newMessageAlert.count} new message{newMessageAlert.count > 1 ? "s" : ""}
            </Typography>
          ) : (
            <Typography variant="caption" noWrap sx={{ color: textSecondary }}>
              {groupChat ? "Group chat" : isOnline ? "Online" : ""}
            </Typography>
          )}
        </Stack>

        {newMessageAlert && (
          <Box
            sx={{
              minWidth: 20,
              height: 20,
              px: 0.5,
              borderRadius: "10px",
              backgroundColor: accent,
              color: "#fff",
              fontSize: "0.7rem",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {newMessageAlert.count}
          </Box>
        )}
      </motion.div>
    </Link>
  );
};

export default memo(ChatItem);
