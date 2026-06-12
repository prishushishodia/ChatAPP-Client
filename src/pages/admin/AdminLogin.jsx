import React, { useEffect } from "react";
import { useInputValidation } from "6pp";
import {
  Container,
  Paper,
  Stack,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { AdminPanelSettings as AdminPanelSettingsIcon } from "@mui/icons-material";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { adminLogin, getAdmin } from "../../redux/thunk/admin";
import {
  accent,
  accentGradient,
  accentTextGradient,
  bgDeep,
  bgElevated,
  bgInput,
  borderStrong,
  borderSubtle,
  textPrimary,
  textSecondary,
} from "../../constants/colors";

const AdminLogin = () => {
  const { isAdmin } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const secretKey = useInputValidation("");

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(adminLogin(secretKey.value));
  };

  useEffect(() => {
    dispatch(getAdmin());
  }, [dispatch]);

  if (isAdmin) return <Navigate to="/admin/dashboard" />;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `radial-gradient(ellipse at top, rgba(124, 92, 252, 0.12), transparent 55%), ${bgDeep}`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={6}
          sx={{
            padding: "2.5rem",
            borderRadius: "1.25rem",
            background: bgElevated,
            backgroundImage: "none",
            border: `1px solid ${borderSubtle}`,
            boxShadow: "0 16px 48px rgba(0, 0, 0, 0.4)",
          }}
        >
          <Stack spacing={2} alignItems="center">
            <AdminPanelSettingsIcon sx={{ fontSize: "2.5rem", color: accent }} />
            <Typography
              variant="h5"
              fontWeight={800}
              letterSpacing="-0.02em"
              sx={{
                background: accentTextGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Threads Admin
            </Typography>
            <Typography variant="body2" sx={{ color: textSecondary }}>
              Enter the secret key to continue
            </Typography>

            <form onSubmit={handleLogin} style={{ width: "100%" }}>
              <TextField
                required
                fullWidth
                margin="normal"
                label="Secret key"
                type="password"
                variant="outlined"
                value={secretKey.value}
                onChange={secretKey.changeHandler}
                InputProps={{
                  sx: {
                    color: textPrimary,
                    backgroundColor: bgInput,
                    borderRadius: "0.625rem",
                  },
                }}
                InputLabelProps={{
                  sx: { color: textSecondary },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: borderSubtle },
                    "&:hover fieldset": { borderColor: borderStrong },
                    "&.Mui-focused fieldset": { borderColor: accent },
                  },
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 2,
                  py: 1.2,
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  borderRadius: "0.625rem",
                  background: accentGradient,
                  color: "white",
                  boxShadow: "0 4px 16px rgba(124, 92, 252, 0.35)",
                  ":hover": {
                    background: accentGradient,
                    opacity: 0.92,
                  },
                }}
              >
                Log in
              </Button>
            </form>
          </Stack>
        </Paper>
      </Container>
    </div>
  );
};

export default AdminLogin;
