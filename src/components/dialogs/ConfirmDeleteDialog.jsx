import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import React from "react";
import { textPrimary, textSecondary } from "../../constants/colors";

const ConfirmDeleteDialog = ({ open, handleClose, deleteHandler }) => {
  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle sx={{ fontWeight: 700, color: textPrimary }}>
        Delete this group?
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: textSecondary }}>
          This will permanently delete the group and all of its messages. This
          action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} sx={{ fontWeight: 600 }}>
          Cancel
        </Button>
        <Button
          onClick={deleteHandler}
          color="error"
          variant="contained"
          sx={{ fontWeight: 700, boxShadow: "none" }}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDeleteDialog;
