import React, { memo } from "react";
import {
  Avatar,
  Button,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import { transformImage } from "../../lib/features";
import {
  accent,
  accentDark,
  bgInput,
  borderSubtle,
  textPrimary,
} from "../../constants/colors";

const NotificationItem = ({ sender, _id, handler }) => {
  const { name, avatar } = sender;

  return (
    <ListItem disableGutters sx={{ py: 0.25 }}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={2}
        width="100%"
        padding="0.75rem 1rem"
        borderRadius="0.875rem"
        sx={{
          backgroundColor: bgInput,
          border: `1px solid ${borderSubtle}`,
          color: textPrimary,
        }}
      >
        <Avatar src={transformImage(avatar)} alt={name} />

        <Typography
          variant="body2"
          sx={{
            flexGrow: 1,
            color: textPrimary,
          }}
        >
          <strong>{name}</strong> sent you a friend request
        </Typography>

        <Stack direction="column" spacing={0.75}>
          <Button
            size="small"
            variant="contained"
            onClick={() => handler({ _id, accept: true })}
            sx={{
              bgcolor: accent,
              color: "#fff",
              fontWeight: 600,
              borderRadius: "0.5rem",
              boxShadow: "none",
              ":hover": {
                bgcolor: accentDark,
                boxShadow: "none",
              },
            }}
          >
            Accept
          </Button>

          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={() => handler({ _id, accept: false })}
            sx={{
              fontWeight: 600,
              borderRadius: "0.5rem",
            }}
          >
            Decline
          </Button>
        </Stack>
      </Stack>
    </ListItem>
  );
};

export default memo(NotificationItem);
