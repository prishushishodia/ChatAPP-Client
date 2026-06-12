import {
  IconButton, Tooltip, Box, Drawer, Stack, Typography,
  TextField, Button, Backdrop, CircularProgress
} from '@mui/material';
import Grid2 from '@mui/material/Grid2';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Done as DoneIcon,
  Edit as EditIcon,
  KeyboardBackspace as KeyboardBackspaceIcon,
  Menu as MenuIcon,
  GroupsOutlined as GroupsOutlinedIcon,
} from "@mui/icons-material";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Suspense, lazy, memo, useEffect, useState } from 'react';
import { Link } from "../components/styles/StyledComponent";
import AvatarCard from "../components/shared/AvatarCard";
import UserItem from "../components/shared/UserItem";
import {
  useChatDetailsQuery,
  useDeleteChatMutation,
  useMyGroupsQuery,
  useRemoveGroupMemberMutation,
  useRenameGroupMutation
} from '../redux/api/api';
import { useAsyncMutation, useErrors } from '../hooks/hooks';
import LayoutLoader from "../components/layout/Loaders";
import { useDispatch, useSelector } from 'react-redux';
import { setIsAddMember } from '../redux/reducers/misc';
import {
  accent,
  accentGradient,
  accentSoft,
  bgDeep,
  bgElevated,
  bgHover,
  bgInput,
  bgSurface,
  borderSubtle,
  borderStrong,
  danger,
  dangerSoft,
  textMuted,
  textPrimary,
  textSecondary,
} from '../constants/colors';

const ConfirmDeleteDialog = lazy(() =>
  import("../components/dialogs/ConfirmDeleteDialog")
);
const AddMemberDialog = lazy(() =>
  import("../components/dialogs/AddMemberDialog")
);

function Group() {
  const chatId = useSearchParams()[0].get("group");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAddMember } = useSelector((state) => state.misc);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupNameUpdatedValue, setGroupNameUpdatedValue] = useState("");
  const [confirmDeleteDialog, setConfirmDeleteDialog] = useState(false);
  const [members, setMembers] = useState([]);

  const myGroups = useMyGroupsQuery("");
  const groupDetails = useChatDetailsQuery({ chatId, populate: true }, { skip: !chatId });
  const [updateName, isLoadingGroupName] = useAsyncMutation(useRenameGroupMutation);
  const [removeMember, isLoadingRemoveMember] = useAsyncMutation(useRemoveGroupMemberMutation);
  const [deleteChat, isLoadingDeleteChat] = useAsyncMutation(useDeleteChatMutation);

  const errors = [
    { isError: myGroups.isError, error: myGroups.error },
    { isError: groupDetails.isError, error: groupDetails.error },
  ];
  useErrors(errors);

  useEffect(() => {
    const groupData = groupDetails.data;
    if (groupData) {
      setGroupName(groupData.chat.name);
      setGroupNameUpdatedValue(groupData.chat.name);
      setMembers(groupData.chat.members);
    }
    return () => {
      setGroupName("");
      setGroupNameUpdatedValue("");
      setMembers([]);
      setIsEdit(false);
    };
  }, [groupDetails.data]);

  const NavigateBack = () => navigate("/");
  const handleMobile = () => setIsMobileMenuOpen((prev) => !prev);
  const handleMobileClose = () => setIsMobileMenuOpen(false);

  const updateGroupName = () => {
    updateName("Updating group name...", { chatId, name: groupNameUpdatedValue });
    setIsEdit(false);
  };

  const openConfirmDeleteHandler = () => setConfirmDeleteDialog(true);
  const closeConfirmDeleteHandler = () => setConfirmDeleteDialog(false);
  const openAddMemberHandler = () => dispatch(setIsAddMember(true));
  const deleteHandler = () => {
    deleteChat("Deleting group...", chatId);
    closeConfirmDeleteHandler();
    navigate("/group");
  };
  const removeMemberHandler = (userId) => {
    removeMember("Removing member...", { chatId, userId });
  };

  const IconButtons = (
    <>
      <Box
        sx={{
          display: { xs: "block", sm: "none" },
          position: "fixed",
          right: "1rem",
          top: "1rem",
        }}
      >
        <IconButton onClick={handleMobile}>
          <MenuIcon sx={{ color: textSecondary }} />
        </IconButton>
      </Box>

      <Tooltip title="Back to chats">
        <IconButton
          sx={{
            position: "absolute",
            top: "2rem",
            left: "2rem",
            bgcolor: bgElevated,
            border: `1px solid ${borderSubtle}`,
            color: textPrimary,
            ":hover": { bgcolor: bgHover },
          }}
          onClick={NavigateBack}
        >
          <KeyboardBackspaceIcon />
        </IconButton>
      </Tooltip>
    </>
  );

  const GroupName = (
    <Stack direction="row" alignItems="center" justifyContent="center" spacing="1rem" padding="3rem 1rem 1.5rem">
      {isEdit ? (
        <>
          <TextField
            value={groupNameUpdatedValue}
            onChange={(e) => setGroupNameUpdatedValue(e.target.value)}
            label="Group name"
            variant="outlined"
            sx={{
              input: { color: textPrimary },
              label: { color: textSecondary },
              fieldset: { borderColor: borderStrong }
            }}
          />
          <Tooltip title="Save name">
            <IconButton onClick={updateGroupName} disabled={isLoadingGroupName}>
              <DoneIcon sx={{ color: accent }} />
            </IconButton>
          </Tooltip>
        </>
      ) : (
        <>
          <Typography
            variant="h4"
            sx={{
              color: textPrimary,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {groupName}
          </Typography>
          <Tooltip title="Rename group">
            <IconButton onClick={() => setIsEdit(true)} disabled={isLoadingGroupName}>
              <EditIcon sx={{ color: textSecondary }} />
            </IconButton>
          </Tooltip>
        </>
      )}
    </Stack>
  );

  const ButtonGroup = (
    <Stack
      direction={{ xs: "column-reverse", sm: "row" }}
      spacing="1rem"
      p={{ xs: "1rem 0", sm: "1rem", md: "1rem 4rem" }}
    >
      <Button
        size="large"
        startIcon={<DeleteIcon />}
        onClick={openConfirmDeleteHandler}
        sx={{
          color: danger,
          bgcolor: dangerSoft,
          fontWeight: 600,
          ":hover": { bgcolor: "rgba(248, 113, 113, 0.22)" },
        }}
      >
        Delete group
      </Button>
      <Button
        size="large"
        variant="contained"
        startIcon={<AddIcon />}
        onClick={openAddMemberHandler}
        sx={{
          background: accentGradient,
          color: "#fff",
          fontWeight: 700,
          boxShadow: "0 4px 14px rgba(124, 92, 252, 0.35)",
          ":hover": {
            background: accentGradient,
            opacity: 0.92,
          },
        }}
      >
        Add member
      </Button>
    </Stack>
  );

  return myGroups.isLoading ? (
    <LayoutLoader />
  ) : (
    <Grid2
      container
      height="100vh"
      sx={{
        background: bgDeep,
        color: textPrimary,
      }}
    >
      <Grid2
        sx={{
          display: { xs: "none", sm: "block" },
          background: bgSurface,
          borderRight: `1px solid ${borderSubtle}`,
        }}
        size={{ sm: 4 }}
      >
        <GroupList myGroups={myGroups?.data?.groups} chatId={chatId} />
      </Grid2>

      <Grid2
        size={{ xs: 12, sm: 8 }}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          padding: "1rem 3rem",
        }}
      >
        {IconButtons}
        {groupName ? (
          <>
            {GroupName}
            <Typography
              margin="1rem 0 0.5rem"
              alignSelf="flex-start"
              variant="overline"
              sx={{ color: textSecondary, fontWeight: 700, letterSpacing: "0.08em" }}
            >
              Members · {members.length}
            </Typography>
            <Stack
              maxWidth="45rem"
              width="100%"
              boxSizing="border-box"
              padding={{ sm: "0.5rem", xs: "0", md: "0.5rem 2rem" }}
              spacing="0.5rem"
              height="50vh"
              overflow="auto"
            >
              {isLoadingRemoveMember ? (
                <Stack alignItems="center" py={4}>
                  <CircularProgress size={28} sx={{ color: accent }} />
                </Stack>
              ) : (
                members.map((i) => (
                  <UserItem
                    user={i}
                    key={i._id}
                    isAdded
                    styling={{
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                      padding: "0.75rem 1.25rem",
                      borderRadius: "0.875rem",
                      bgcolor: bgElevated,
                    }}
                    handler={removeMemberHandler}
                  />
                ))
              )}
            </Stack>
            {ButtonGroup}
          </>
        ) : (
          <Stack height="100%" alignItems="center" justifyContent="center" spacing={1.5}>
            <GroupsOutlinedIcon sx={{ fontSize: "3.5rem", color: textMuted }} />
            <Typography variant="h6" sx={{ color: textSecondary }}>
              Manage your groups
            </Typography>
            <Typography variant="body2" sx={{ color: textMuted }}>
              Select a group from the list to rename it or manage members
            </Typography>
          </Stack>
        )}
      </Grid2>

      {isAddMember && (
        <Suspense fallback={<Backdrop open />}>
          <AddMemberDialog chatId={chatId} />
        </Suspense>
      )}
      {confirmDeleteDialog && (
        <Suspense fallback={<Backdrop open />}>
          <ConfirmDeleteDialog
            open={confirmDeleteDialog}
            handleClose={closeConfirmDeleteHandler}
            deleteHandler={deleteHandler}
          />
        </Suspense>
      )}
      <Drawer
        sx={{ display: { xs: "block", sm: "none" } }}
        open={isMobileMenuOpen}
        onClose={handleMobileClose}
        PaperProps={{ sx: { bgcolor: bgSurface, backgroundImage: "none" } }}
      >
        <GroupList w="70vw" myGroups={myGroups?.data?.groups} chatId={chatId} />
      </Drawer>
    </Grid2>
  );
}

const GroupList = ({ w = "100%", myGroups = [], chatId }) => (
  <Stack
    width={w}
    sx={{
      background: bgSurface,
      height: "100vh",
      overflow: "auto",
      paddingY: "0.5rem",
    }}
  >
    <Typography
      variant="overline"
      sx={{
        color: textSecondary,
        fontWeight: 700,
        letterSpacing: "0.08em",
        padding: "0.75rem 1.25rem 0.25rem",
      }}
    >
      Your groups
    </Typography>
    {myGroups.length > 0 ? (
      myGroups.map((group) => <GroupListItem group={group} chatId={chatId} key={group._id} />)
    ) : (
      <Typography textAlign="center" padding="1.5rem" variant="body2" sx={{ color: textMuted }}>
        You haven't created any groups yet
      </Typography>
    )}
  </Stack>
);

const GroupListItem = memo(({ group, chatId }) => {
  const { name, avatar, _id } = group;
  const isActive = chatId === _id;
  return (
    <Link
      to={`?group=${_id}`}
      onClick={(e) => {
        if (chatId === _id) e.preventDefault();
      }}
    >
      <Stack
        direction="row"
        spacing="1rem"
        alignItems="center"
        sx={{
          padding: "0.75rem 1rem",
          margin: "0.125rem 0.5rem",
          borderRadius: "0.75rem",
          bgcolor: isActive ? accentSoft : "transparent",
          borderLeft: isActive ? `3px solid ${accent}` : "3px solid transparent",
          transition: "background-color 0.2s ease",
          ":hover": { bgcolor: isActive ? accentSoft : bgInput },
        }}
      >
        <AvatarCard avatar={avatar} />
        <Typography color={textPrimary} fontWeight={600} noWrap>
          {name}
        </Typography>
      </Stack>
    </Link>
  );
});

export default Group;
