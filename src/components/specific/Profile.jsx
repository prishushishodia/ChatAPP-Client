import { Avatar, Box, Stack, Typography } from '@mui/material'
import {
  InfoOutlined as BioIcon,
  AlternateEmail as UserNameIcon,
  CalendarMonth as CalendarIcon,
} from "@mui/icons-material";
import moment from "moment";
import { transformImage } from '../../lib/features';
import {
  accent,
  accentSoft,
  bgElevated,
  borderSubtle,
  textPrimary,
  textSecondary,
} from '../../constants/colors';

const Profile = ({ user }) => {
  return (
    <Stack spacing="1.25rem" direction="column" alignItems="center">
      <Avatar
        sx={{
          width: 150,
          height: 150,
          objectFit: "contain",
          border: `3px solid ${accent}`,
          boxShadow: "0 8px 24px rgba(124, 92, 252, 0.25)",
        }}
        src={transformImage(user?.avatar?.url)}
      />

      <Stack spacing={0.25} alignItems="center">
        <Typography variant="h6" fontWeight={700} color={textPrimary}>
          {user?.name}
        </Typography>
        <Typography variant="body2" color={textSecondary}>
          @{user?.username}
        </Typography>
      </Stack>

      <Stack spacing="0.75rem" width="100%">
        <ProfileCard heading="Bio" text={user?.bio} Icon={<BioIcon fontSize="small" />} />
        <ProfileCard
          heading="Username"
          text={user?.username}
          Icon={<UserNameIcon fontSize="small" />}
        />
        <ProfileCard
          heading="Joined"
          text={moment(user?.createdAt).fromNow()}
          Icon={<CalendarIcon fontSize="small" />}
        />
      </Stack>
    </Stack>
  )
}

const ProfileCard = ({ text, Icon, heading }) => (
  <Stack
    direction="row"
    alignItems="center"
    spacing="0.875rem"
    sx={{
      width: "100%",
      bgcolor: bgElevated,
      border: `1px solid ${borderSubtle}`,
      borderRadius: "0.875rem",
      padding: "0.75rem 1rem",
    }}
  >
    {Icon && (
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: "0.625rem",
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
    )}

    <Stack minWidth={0}>
      <Typography color={textSecondary} variant="caption">
        {heading}
      </Typography>
      <Typography variant="body2" color={textPrimary} sx={{ wordBreak: "break-word" }}>
        {text}
      </Typography>
    </Stack>
  </Stack>
);

export default Profile
