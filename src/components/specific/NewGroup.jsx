import {
  Button,
  Dialog,
  DialogTitle,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import UserItem from "../shared/UserItem";
import { useInputValidation } from "6pp";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  useAvailableFriendsQuery,
  useNewGroupMutation,
} from "../../redux/api/api";
import { useErrors, useAsyncMutation } from "../../hooks/hooks";
import { setIsNewGroup } from "../../redux/reducers/misc";
import toast from "react-hot-toast";
import {
  accentGradient,
  bgInput,
  textMuted,
  textPrimary,
  textSecondary,
} from "../../constants/colors";

const NewGroup = () => {
  const dispatch = useDispatch();
  const { isNewGroup } = useSelector((state) => state.misc);

  const { isError, error, isLoading, data } = useAvailableFriendsQuery();
  const [newGroup, isLoadingNewGroup] = useAsyncMutation(useNewGroupMutation);

  const GroupName = useInputValidation("");
  const [selectedMembers, setSelectedMembers] = useState([]);

  const errors = [{ isError, error }];
  useErrors(errors);

  const selectMemberHandler = (_id) => {
    setSelectedMembers((prev) =>
      prev.includes(_id)
        ? prev.filter((id) => id !== _id)
        : [...prev, _id]
    );
  };

  const SubmitHandler = () => {
    if (!GroupName.value) return toast.error("Group name is required");

    if (selectedMembers.length < 2)
      return toast.error("Select at least 2 members");

    newGroup("Creating new group...", {
      name: GroupName.value,
      members: selectedMembers,
    });

    dispatch(setIsNewGroup(false));
  };

  const closeHandler = () => {
    dispatch(setIsNewGroup(false));
  };

  return (
    <Dialog open={isNewGroup} onClose={closeHandler}>
      <Stack
        p={{ xs: "1.5rem", sm: "2rem" }}
        width={{ xs: "90vw", sm: "25rem" }}
        spacing="1.25rem"
      >
        <DialogTitle
          sx={{
            textAlign: "center",
            fontWeight: 700,
            color: textPrimary,
            fontSize: "1.4rem",
            p: 0,
          }}
        >
          Create a group
        </DialogTitle>

        <TextField
          label="Group name"
          value={GroupName.value}
          onChange={GroupName.changeHandler}
          InputProps={{
            sx: {
              background: bgInput,
              borderRadius: "0.625rem",
              color: textPrimary,
            },
          }}
          InputLabelProps={{ sx: { color: textSecondary } }}
        />

        <Typography variant="body2" sx={{ color: textSecondary, fontWeight: 600 }}>
          Members{selectedMembers.length > 0 ? ` · ${selectedMembers.length} selected` : ""}
        </Typography>

        <Stack
          spacing={0.5}
          sx={{
            maxHeight: "220px",
            overflowY: "auto",
            pr: "4px",
          }}
        >
          {isLoading ? (
            <Skeleton variant="rounded" height={56} sx={{ bgcolor: bgInput, borderRadius: "0.875rem" }} />
          ) : data?.friends?.length > 0 ? (
            data?.friends?.map((user) => (
              <UserItem
                key={user._id}
                user={user}
                handler={selectMemberHandler}
                isAdded={selectedMembers.includes(user._id)}
              />
            ))
          ) : (
            <Typography variant="body2" textAlign="center" sx={{ color: textMuted, py: 2 }}>
              Add some friends first to create a group
            </Typography>
          )}
        </Stack>

        <Stack direction="row" spacing={1.5} justifyContent="flex-end">
          <Button
            variant="text"
            color="error"
            onClick={closeHandler}
            sx={{ fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={SubmitHandler}
            disabled={isLoadingNewGroup}
            sx={{
              background: accentGradient,
              color: "#fff",
              fontWeight: 700,
              px: 3,
              boxShadow: "0 4px 14px rgba(124, 92, 252, 0.35)",
              ":hover": {
                background: accentGradient,
                opacity: 0.92,
              },
            }}
          >
            Create
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
};

export default NewGroup;
