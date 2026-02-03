import { Box } from "@mui/material";

export default function Background() {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        background:
          "radial-gradient(circle at 20% 20%, rgba(232,191,200,0.25), transparent 40%)," +
          "radial-gradient(circle at 80% 30%, rgba(0,0,0,0.04), transparent 45%)," +
          "linear-gradient(180deg, #fbf9f7, #ffffff)",
      }}
    />
  );
}
