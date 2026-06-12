import { Remove as RemoveIcon, Add as AddIcon } from '@mui/icons-material';
import {
  Avatar,
  IconButton,
  ListItem,
  Stack,
  Typography,
} from '@mui/material';
import { memo } from 'react';
import {
  accent,
  accentDark,
  bgHover,
  bgInput,
  borderSubtle,
  danger,
  textPrimary,
} from '../../constants/colors';

const UserItem = ({
  user,
  handler,
  handlerIsLoading,
  isAdded = false,
  styling = {},
}) => {
  const { name, _id, avatar } = user;

  return (
    <ListItem disableGutters sx={{ py: 0.25 }}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={2}
        width="100%"
        padding="0.6rem 0.875rem"
        borderRadius="0.875rem"
        sx={{
          backgroundColor: bgInput,
          border: `1px solid ${borderSubtle}`,
          color: textPrimary,
          transition: "background-color 0.2s ease",
          "&:hover": {
            backgroundColor: bgHover,
          },
          ...styling,
        }}
      >
        <Avatar src={avatar} alt={name} />

        <Typography
          variant="body1"
          noWrap
          sx={{
            flexGrow: 1,
            fontWeight: 500,
            color: textPrimary,
          }}
        >
          {name}
        </Typography>

        <IconButton
          size="small"
          onClick={() => handler(_id)}
          disabled={handlerIsLoading}
          sx={{
            bgcolor: isAdded ? danger : accent,
            color: "#fff",
            ":hover": {
              bgcolor: isAdded ? "#dc2626" : accentDark,
            },
          }}
        >
          {isAdded ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
        </IconButton>
      </Stack>
    </ListItem>
  );
};

export default memo(UserItem);
