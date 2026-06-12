import {
  AppBar,
  Box,
  IconButton,
  Badge,
  Toolbar,
  Typography,
  Tooltip,
  Backdrop,
} from '@mui/material';
import {
  GroupAdd as GroupAddIcon,
  Menu as MenuIcon,
  Search as SearchIcon,
  Groups as GroupsIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material';
import React, { Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { server } from '../../constants/config';
import { useDispatch, useSelector } from 'react-redux';
import { userNotExists } from '../../redux/reducers/auth';
import toast from 'react-hot-toast';
import { resetNotificationCount } from '../../redux/reducers/chat';
import {
  setIsMobile,
  setIsSearch,
  setIsNewGroup,
  setIsNotification,
} from '../../redux/reducers/misc';
import {
  accentTextGradient,
  bgElevated,
  bgHover,
  borderSubtle,
  textSecondary,
} from '../../constants/colors';

const Search = lazy(() => import('../specific/Search'));
const Notifications = lazy(() => import('../specific/Notifications'));
const NewGroup = lazy(() => import('../specific/NewGroup'));

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isSearch, isNotification, isNewGroup } = useSelector(
    (state) => state.misc
  );
  const { notificationCount } = useSelector((state) => state.chat);

  const handleMobile = () => dispatch(setIsMobile(true));
  const openSearch = () => dispatch(setIsSearch(true));
  const openNewGroup = () => dispatch(setIsNewGroup(true));
  const openNotification = () => {
    dispatch(setIsNotification(true));
    dispatch(resetNotificationCount());
  };

  const logoutHandler = async () => {
    try {
      const { data } = await axios.get(`${server}/api/v1/user/logout`, {
        withCredentials: true,
      });
      dispatch(userNotExists());
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
  };

  const navigateToGroup = () => navigate('/group');

  return (
    <>
      <Box sx={{ flexGrow: 1 }} height="4rem">
        <AppBar
          position="static"
          sx={{
            backgroundColor: bgElevated,
            backgroundImage: 'none',
            borderBottom: `1px solid ${borderSubtle}`,
            boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
          }}
        >
          <Toolbar>
            <Typography
              variant="h6"
              sx={{
                display: { xs: 'none', sm: 'block' },
                background: accentTextGradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800,
                fontSize: '1.5rem',
                letterSpacing: '-0.02em',
                cursor: 'pointer',
              }}
              onClick={() => navigate('/')}
            >
              Threads
            </Typography>

            {/* Hamburger for Mobile */}
            <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
              <IconButton color="inherit" onClick={handleMobile}>
                <MenuIcon />
              </IconButton>
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            {/* Action Buttons */}
            <Box>
              <IconBtn title="Search people" icon={<SearchIcon />} onClick={openSearch} />
              <IconBtn title="New group" icon={<GroupAddIcon />} onClick={openNewGroup} />
              <IconBtn
                title="Manage groups"
                icon={<GroupsIcon />}
                onClick={navigateToGroup}
              />
              <IconBtn
                title="Notifications"
                icon={<NotificationsIcon />}
                onClick={openNotification}
                value={notificationCount}
              />
              <IconBtn title="Log out" icon={<LogoutIcon />} onClick={logoutHandler} />
            </Box>
          </Toolbar>
        </AppBar>
      </Box>

      {isSearch && (
        <Suspense fallback={<Backdrop open />}>
          <Search />
        </Suspense>
      )}
      {isNotification && (
        <Suspense fallback={<Backdrop open />}>
          <Notifications />
        </Suspense>
      )}
      {isNewGroup && (
        <Suspense fallback={<Backdrop open />}>
          <NewGroup />
        </Suspense>
      )}
    </>
  );
}

const IconBtn = ({ title, icon, onClick, value }) => {
  return (
    <Tooltip title={title}>
      <IconButton
        size="large"
        onClick={onClick}
        sx={{
          mx: 0.25,
          color: textSecondary,
          transition: 'color 0.2s ease, background-color 0.2s ease',
          '&:hover': {
            bgcolor: bgHover,
            color: '#fff',
          },
        }}
      >
        {value ? (
          <Badge badgeContent={value} color="error">
            {icon}
          </Badge>
        ) : (
          icon
        )}
      </IconButton>
    </Tooltip>
  );
};

export default Header;
