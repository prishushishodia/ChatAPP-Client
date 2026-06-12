import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { HelmetProvider } from 'react-helmet-async'
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material"
import { Provider } from "react-redux"
import store from "./redux/store.js"
import {
  accent,
  bgDeep,
  bgElevated,
  bgHover,
  borderSubtle,
  danger,
  info,
  online,
  textPrimary,
  textSecondary,
} from './constants/colors.js'

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: accent },
    secondary: { main: info },
    success: { main: online },
    error: { main: danger },
    background: { default: bgDeep, paper: bgElevated },
    text: { primary: textPrimary, secondary: textSecondary },
    divider: borderSubtle,
  },
  typography: {
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*::-webkit-scrollbar": { width: "6px", height: "6px" },
        "*::-webkit-scrollbar-thumb": {
          backgroundColor: borderSubtle,
          borderRadius: "6px",
        },
        "*::-webkit-scrollbar-track": { background: "transparent" },
        body: { backgroundColor: bgDeep },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: bgElevated,
          backgroundImage: "none",
          border: `1px solid ${borderSubtle}`,
          borderRadius: "1.25rem",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: bgElevated,
          backgroundImage: "none",
          border: `1px solid ${borderSubtle}`,
          borderRadius: "0.75rem",
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: bgHover,
          border: `1px solid ${borderSubtle}`,
          color: textPrimary,
          fontSize: "0.75rem",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: "0.625rem" },
      },
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </HelmetProvider>
    </Provider>
  </StrictMode>,
)
