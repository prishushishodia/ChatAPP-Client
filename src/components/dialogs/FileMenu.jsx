import { ListItemIcon, ListItemText, Menu, MenuItem, MenuList } from '@mui/material'
import {
  AudiotrackOutlined as AudioIcon,
  ImageOutlined as ImageIcon,
  InsertDriveFileOutlined as FileIcon,
  VideocamOutlined as VideoIcon,
} from "@mui/icons-material";
import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setIsFileMenu, setUploadingLoader } from '../../redux/reducers/misc';
import toast from "react-hot-toast"
import { useSendAttachmentsMutation } from '../../redux/api/api';
import { accent } from '../../constants/colors';

const FileMenu = ({ anchorEl, chatId }) => {
  const { isFileMenu } = useSelector((state) => state.misc)
  const dispatch = useDispatch();
  const [sendAttachments] = useSendAttachmentsMutation();

  const imageRef = useRef(null);
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const fileRef = useRef(null);

  const closeFileMenu = () => { dispatch(setIsFileMenu(false)) }

  const selectImage = () => imageRef.current?.click();
  const selectAudio = () => audioRef.current?.click();
  const selectVideo = () => videoRef.current?.click();
  const selectFile = () => fileRef.current?.click();

  const fileChangeHandler = async (e, key) => {
    const files = Array.from(e.target.files);

    if (files.length <= 0) return;

    if (files.length > 5)
      return toast.error(`You can only send 5 ${key.toLowerCase()} at a time`);

    dispatch(setUploadingLoader(true))

    const toastId = toast.loading(`Sending ${key.toLowerCase()}...`);
    closeFileMenu();

    try {
      const myForm = new FormData()
      myForm.append("chatId", chatId)
      files.forEach((file) => myForm.append("files", file));

      const res = await sendAttachments(myForm)

      if (res.data) toast.success(`${key} sent`, { id: toastId });
      else toast.error(`Couldn't send ${key.toLowerCase()}`, { id: toastId });

    } catch (error) {
      toast.error(error, { id: toastId });
    } finally {
      setUploadingLoader(false)
    }
  }

  const options = [
    {
      label: "Image",
      icon: <ImageIcon fontSize="small" sx={{ color: accent }} />,
      onClick: selectImage,
      input: (
        <input
          type="file"
          multiple
          accept="image/png, image/jpeg, image/gif"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Images")}
          ref={imageRef}
        />
      ),
    },
    {
      label: "Audio",
      icon: <AudioIcon fontSize="small" sx={{ color: accent }} />,
      onClick: selectAudio,
      input: (
        <input
          type="file"
          multiple
          accept="audio/mpeg, audio/wav"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Audio")}
          ref={audioRef}
        />
      ),
    },
    {
      label: "Video",
      icon: <VideoIcon fontSize="small" sx={{ color: accent }} />,
      onClick: selectVideo,
      input: (
        <input
          type="file"
          multiple
          accept="video/mp4, video/webm, video/ogg"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Videos")}
          ref={videoRef}
        />
      ),
    },
    {
      label: "File",
      icon: <FileIcon fontSize="small" sx={{ color: accent }} />,
      onClick: selectFile,
      input: (
        <input
          type="file"
          multiple
          accept="*"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Files")}
          ref={fileRef}
        />
      ),
    },
  ];

  return (
    <Menu
      anchorEl={anchorEl}
      open={isFileMenu}
      onClose={closeFileMenu}
      anchorOrigin={{ vertical: "top", horizontal: "left" }}
      transformOrigin={{ vertical: "bottom", horizontal: "left" }}
    >
      <MenuList sx={{ width: "11rem", py: 0 }}>
        {options.map(({ label, icon, onClick, input }) => (
          <MenuItem key={label} onClick={onClick} sx={{ borderRadius: "0.5rem", mx: 0.5 }}>
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primaryTypographyProps={{ fontSize: "0.9rem" }}>
              {label}
            </ListItemText>
            {input}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  )
}

export default FileMenu
