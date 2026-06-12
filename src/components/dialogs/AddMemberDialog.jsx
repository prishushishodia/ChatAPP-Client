import { Button, Dialog, DialogTitle, Skeleton, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import UserItem from "../shared/UserItem";
import { useDispatch, useSelector } from "react-redux";
import { setIsAddMember } from "../../redux/reducers/misc";
import { useAddGroupMembersMutation, useAvailableFriendsQuery } from "../../redux/api/api";
import { useAsyncMutation, useErrors } from "../../hooks/hooks";
import { accentGradient, bgInput, textMuted, textPrimary } from "../../constants/colors";

const AddMemberDialog = ({ chatId }) => {

  const dispatch = useDispatch()

  const { isLoading, data, isError, error } = useAvailableFriendsQuery(chatId)
  const [addMember, isLoadingAddMembers] = useAsyncMutation(useAddGroupMembersMutation)
  const { isAddMember } = useSelector((state) => state.misc)

  const [selectedMembers, setSelectedMembers] = useState([]);

  const selectMemberHandler = (id) => {
    setSelectedMembers((prev) =>
      prev.includes(id)
        ? prev.filter((currElement) => currElement !== id)
        : [...prev, id]
    );
  };

  const closeHandler = () => {
    dispatch(setIsAddMember(false))
  };

  const addMemberSubmitHandler = () => {
    addMember("Adding members...", { members: selectedMembers, chatId })
    closeHandler();
  };

  useErrors([{ isError, error }])

  return (
    <Dialog open={isAddMember} onClose={closeHandler}>
      <Stack p="1.75rem" width={{ xs: "85vw", sm: "22rem" }} spacing="1.25rem">
        <DialogTitle
          textAlign="center"
          sx={{ p: 0, fontWeight: 700, fontSize: "1.4rem", color: textPrimary }}
        >
          Add members
        </DialogTitle>

        <Stack spacing={0.5} sx={{ maxHeight: "240px", overflowY: "auto", pr: "4px" }}>
          {isLoading ? (
            <Skeleton variant="rounded" height={56} sx={{ bgcolor: bgInput, borderRadius: "0.875rem" }} />
          ) : data?.friends?.length > 0 ? (
            data?.friends?.map((i) => (
              <UserItem
                key={i._id}
                user={i}
                handler={selectMemberHandler}
                isAdded={selectedMembers.includes(i._id)}
              />
            ))
          ) : (
            <Typography textAlign="center" variant="body2" sx={{ color: textMuted, py: 2 }}>
              No friends left to add
            </Typography>
          )}
        </Stack>

        <Stack direction="row" spacing={1.5} justifyContent="flex-end">
          <Button color="error" onClick={closeHandler} sx={{ fontWeight: 600 }}>
            Cancel
          </Button>
          <Button
            onClick={addMemberSubmitHandler}
            variant="contained"
            disabled={isLoadingAddMembers || selectedMembers.length === 0}
            sx={{
              background: accentGradient,
              fontWeight: 700,
              px: 3,
              boxShadow: "0 4px 14px rgba(124, 92, 252, 0.35)",
              ":hover": { background: accentGradient, opacity: 0.92 },
            }}
          >
            Add
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
};

export default AddMemberDialog;
