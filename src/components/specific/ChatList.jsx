import React from 'react';
import { Stack, Typography } from "@mui/material";
import { ForumOutlined as ForumOutlinedIcon } from "@mui/icons-material";
import ChatItem from '../shared/ChatItem';
import { bgSurface, textMuted, textSecondary } from '../../constants/colors';

export const ChatList = ({
  w = "100%",
  chats = [],
  chatId,
  onlineUsers = [],
  newMessagesAlert = [{ chatId: "", count: 0 }],
  handleDeleteChat,
}) => {
  return (
    <Stack
      width={w}
      direction="column"
      overflow="auto"
      height="100%"
      sx={{
        bgcolor: bgSurface,
        paddingBottom: "0.5rem",
      }}
    >
      <Typography
        variant="overline"
        sx={{
          color: textSecondary,
          fontWeight: 700,
          letterSpacing: "0.08em",
          padding: "1rem 1.25rem 0.5rem",
        }}
      >
        Chats
      </Typography>

      {chats?.length === 0 && (
        <Stack alignItems="center" spacing={1} sx={{ padding: "3rem 1.5rem" }}>
          <ForumOutlinedIcon sx={{ fontSize: "2.5rem", color: textMuted }} />
          <Typography variant="body2" textAlign="center" sx={{ color: textMuted }}>
            No conversations yet.
            <br />
            Search for people to start chatting.
          </Typography>
        </Stack>
      )}

      {chats?.map((data, index) => {
        const { avatar, name, _id, groupChat, members } = data;
        const newMessageAlert = newMessagesAlert.find((item) => item.chatId === _id);
        const isOnline = members?.some((member) => onlineUsers.includes(member));

        return (
          <ChatItem
            key={_id}
            index={index}
            avatar={avatar}
            name={name}
            _id={_id}
            groupChat={groupChat}
            sameSender={chatId === _id}
            isOnline={isOnline}
            newMessageAlert={newMessageAlert}
            handleDeleteChat={handleDeleteChat}
          />
        );
      })}
    </Stack>
  );
};
