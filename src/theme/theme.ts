import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#fbf9f7",
      paper: "rgba(255,255,255,0.85)",
    },
    primary: {
      main: "#1c1c1e", // שחור יוקרתי
    },
    secondary: {
      main: "#e8bfc8", // rose champagne
    },
    text: {
      primary: "#1c1c1e",
      secondary: "rgba(28,28,30,0.65)",
    },
  },
  shape: {
    borderRadius: 22,
  },
  typography: {
    fontFamily:
      '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont',
    h2: {
      fontWeight: 800,
      letterSpacing: -1.2,
    },
    h3: {
      fontWeight: 800,
      letterSpacing: -1,
    },
    button: {
      textTransform: "none",
      fontWeight: 700,
      letterSpacing: 0.3,
    },
  },
});
