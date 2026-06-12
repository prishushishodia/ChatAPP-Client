import React, { useState } from 'react';
import { useFileHandler, useInputValidation } from "6pp";
import {
  Container,
  Avatar,
  IconButton,
  Paper,
  Stack,
  Typography,
  TextField,
  Button
} from '@mui/material';
import { CameraAlt as CameraAltIcon } from "@mui/icons-material";
import { VisuallyHiddenInput } from '../components/styles/StyledComponent.jsx';
import { usernameValidator } from '../utils/validators.js';
import { useDispatch } from 'react-redux';
import axios from "axios";
import { server } from '../constants/config';
import toast from "react-hot-toast";
import { userExists } from "../redux/reducers/auth.js";
import {
  accent,
  accentDark,
  accentGradient,
  accentTextGradient,
  bgDeep,
  bgElevated,
  bgInput,
  borderSubtle,
  textPrimary,
  textSecondary,
} from '../constants/colors.js';

const fieldProps = {
  InputProps: {
    sx: { background: bgInput, color: textPrimary, borderRadius: "0.625rem" },
  },
  InputLabelProps: { sx: { color: textSecondary } },
};

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const toggleLogin = () => setIsLogin(prev => !prev);

  const name = useInputValidation("");
  const bio = useInputValidation("");
  const username = useInputValidation("", usernameValidator);
  const password = useInputValidation("");

  const avatar = useFileHandler("single", 100);
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const toastId = toast.loading("Logging in...");
    const config = {
      withCredentials: true,
      headers: { "Content-Type": "application/json" }
    };

    try {
      const { data } = await axios.post(`${server}/api/v1/user/login`, { username: username.value, password: password.value }, config);
      dispatch(userExists(data.user));
      toast.success(data.message, { id: toastId });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const toastId = toast.loading("Creating your account...");
    const config = {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" }
    };

    const formData = new FormData();
    formData.append("avatar", avatar.file);
    formData.append("name", name.value);
    formData.append("bio", bio.value);
    formData.append("username", username.value);
    formData.append("password", password.value);

    try {
      const { data } = await axios.post(`${server}/api/v1/user/newuser`, formData, config);
      dispatch(userExists(data.user));
      toast.success(data.message, { id: toastId });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  const submitButtonSx = {
    marginTop: 2,
    py: 1.1,
    background: accentGradient,
    color: "#fff",
    fontWeight: 700,
    fontSize: "0.95rem",
    borderRadius: "0.625rem",
    boxShadow: "0 4px 16px rgba(124, 92, 252, 0.35)",
    ":hover": {
      background: accentGradient,
      opacity: 0.92,
    },
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: `radial-gradient(ellipse at top, rgba(124, 92, 252, 0.12), transparent 55%), ${bgDeep}`,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "2rem"
    }}>
      <Container maxWidth="xs">
        <Paper elevation={6} sx={{
          padding: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderRadius: "1.25rem",
          border: `1px solid ${borderSubtle}`,
          backgroundColor: bgElevated,
          backgroundImage: "none",
          boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
        }}>
          <Typography variant="h4" sx={{
            fontWeight: 800,
            letterSpacing: "-0.02em",
            background: accentTextGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Threads
          </Typography>
          <Typography variant="body2" sx={{ mb: 2, mt: 0.5, color: textSecondary }}>
            {isLogin ? "Welcome back — log in to continue" : "Create your account to get started"}
          </Typography>

          {isLogin ? (
            <form style={{ width: "100%", marginTop: "0.5rem" }} onSubmit={handleLogin}>
              <TextField
                required
                fullWidth
                margin="normal"
                label="Username"
                variant="outlined"
                value={username.value}
                onChange={username.changeHandler}
                {...fieldProps}
              />
              <TextField
                required
                fullWidth
                margin="normal"
                label="Password"
                type="password"
                variant="outlined"
                value={password.value}
                onChange={password.changeHandler}
                {...fieldProps}
              />
              <Button
                sx={submitButtonSx}
                variant="contained"
                fullWidth
                disabled={isLoading}
                type="submit"
              >
                Log in
              </Button>

              <Typography textAlign="center" m="1.25rem" color={textSecondary} variant="body2">
                New to Threads?
              </Typography>

              <Button variant="text" fullWidth onClick={toggleLogin} disabled={isLoading} sx={{ color: accent, fontWeight: 600 }}>
                Create an account
              </Button>
            </form>
          ) : (
            <>
              <Stack position="relative" width="8rem" margin="auto">
                <Avatar sx={{ width: "8rem", height: "8rem", objectFit: "contain", border: `3px solid ${accent}` }} src={avatar.preview} />
                <IconButton
                  sx={{
                    position: "absolute",
                    bottom: "0",
                    right: "0",
                    color: "white",
                    bgcolor: accent,
                    ":hover": { bgcolor: accentDark }
                  }}
                  component="label"
                >
                  <CameraAltIcon fontSize="small" />
                  <VisuallyHiddenInput type="file" onChange={avatar.changeHandler} />
                </IconButton>
              </Stack>
              {avatar.error && (
                <Typography m="1rem auto" width="fit-content" display="block" color="error" variant="caption">
                  {avatar.error}
                </Typography>
              )}

              <form style={{ width: "100%", marginTop: "1rem" }} onSubmit={handleSignUp}>
                <TextField
                  required
                  fullWidth
                  margin="normal"
                  label="Name"
                  variant="outlined"
                  value={name.value}
                  onChange={name.changeHandler}
                  {...fieldProps}
                />
                <TextField
                  required
                  fullWidth
                  margin="normal"
                  label="Bio"
                  variant="outlined"
                  value={bio.value}
                  onChange={bio.changeHandler}
                  {...fieldProps}
                />
                <TextField
                  required
                  fullWidth
                  margin="normal"
                  label="Username"
                  variant="outlined"
                  value={username.value}
                  onChange={username.changeHandler}
                  {...fieldProps}
                />
                {username.error && (
                  <Typography color="error" variant="caption">
                    {username.error}
                  </Typography>
                )}
                <TextField
                  required
                  fullWidth
                  margin="normal"
                  label="Password"
                  type="password"
                  variant="outlined"
                  value={password.value}
                  onChange={password.changeHandler}
                  {...fieldProps}
                />

                <Button
                  sx={submitButtonSx}
                  variant="contained"
                  fullWidth
                  disabled={isLoading}
                  type="submit"
                >
                  Sign up
                </Button>

                <Typography textAlign="center" m="1.25rem" color={textSecondary} variant="body2">
                  Already have an account?
                </Typography>

                <Button variant="text" fullWidth onClick={toggleLogin} disabled={isLoading} sx={{ color: accent, fontWeight: 600 }}>
                  Log in
                </Button>
              </form>
            </>
          )}
        </Paper>
      </Container>
    </div>
  );
}

export default Login;
