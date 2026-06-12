import { Dialog, Stack, DialogTitle, Typography, Skeleton } from '@mui/material'
import { NotificationsNoneOutlined as NotificationsNoneIcon } from '@mui/icons-material'
import React from 'react'
import NotificationItem from '../shared/NotificationItem'
import { useAcceptFriendRequestMutation, useGetNotificationsQuery } from '../../redux/api/api'
import { useAsyncMutation, useErrors } from '../../hooks/hooks'
import { useDispatch, useSelector } from 'react-redux'
import { setIsNotification } from '../../redux/reducers/misc'
import { bgInput, textMuted, textPrimary } from '../../constants/colors'

const Notifications = () => {

  const { isNotification } = useSelector((state) => state.misc)

  const dispatch = useDispatch()

  const { isLoading, data, isError, error } = useGetNotificationsQuery()

  const [acceptRequest] = useAsyncMutation(useAcceptFriendRequestMutation)

  useErrors([{ isError, error }]);

  const closeHandler = () => {
    dispatch(setIsNotification(false))
  }

  const FriendRequestHandler = async ({ _id, accept }) => {
    await acceptRequest("Accepting...", { requestId: _id, accept });
    dispatch(setIsNotification(false))
  }

  return (
    <Dialog open={isNotification} onClose={closeHandler}>
      <Stack
        p={{ xs: "1.5rem", sm: "2rem" }}
        width={{ xs: "90vw", sm: "25rem" }}
        spacing={1.5}
      >
        <DialogTitle
          sx={{
            textAlign: "center",
            fontWeight: 700,
            fontSize: "1.4rem",
            color: textPrimary,
            p: 0,
          }}
        >
          Notifications
        </DialogTitle>

        {isLoading ? (
          <Skeleton variant="rounded" height={64} sx={{ bgcolor: bgInput, borderRadius: "0.875rem" }} />
        ) : data?.allRequests.length > 0 ? (
          data?.allRequests?.map(({ sender, _id }) => (
            <NotificationItem _id={_id} sender={sender} handler={FriendRequestHandler} key={_id} />
          ))
        ) : (
          <Stack alignItems="center" spacing={1} py={3}>
            <NotificationsNoneIcon sx={{ fontSize: "2.5rem", color: textMuted }} />
            <Typography variant="body2" textAlign="center" sx={{ color: textMuted }}>
              You're all caught up
            </Typography>
          </Stack>
        )}
      </Stack>
    </Dialog>
  )
}

export default Notifications
