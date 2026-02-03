import { useEffect, useMemo, useRef } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  Stack,
  Typography,
  Grid,
  Chip,
} from "@mui/material";
import Background from "../components/Background";
import confetti from "canvas-confetti";
import { useNavigate } from "react-router-dom";

function fireLuxuryConfetti() {
  confetti({
    particleCount: 110,
    spread: 65,
    origin: { y: 0.78 },
    gravity: 0.95,
    scalar: 1.0,
    colors: ["#1c1c1e", "#ffffff", "#e8bfc8"],
  });
}

export default function Yay() {
  const nav = useNavigate();
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    fireLuxuryConfetti();
  }, []);

  // גובה GIF חכם כדי שלא תהיה גלילה
  const gifMaxH = useMemo(() => {
    // CSS דרך sx (רספונסיבי)
    return { xs: 200, sm: 240, md: 280 };
  }, []);

  return (
    <>
      <Background />

      <Container
        maxWidth="lg"
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          px: 2,
          py: 2,
        }}
      >
        <Card
          sx={{
            width: "100%",
            p: { xs: 2.2, sm: 3 },
            textAlign: "center",
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 30px 90px rgba(0,0,0,0.08)",
            overflow: "hidden",
            position: "relative",
            borderRadius: 6,
          }}
        >
          {/* subtle glow */}
          <Box
            sx={{
              position: "absolute",
              inset: -160,
              background:
                "radial-gradient(circle at 50% 0%, rgba(232,191,200,0.35), transparent 58%)",
              filter: "blur(22px)",
              pointerEvents: "none",
            }}
          />

          <Stack spacing={1.4} sx={{ position: "relative" }}>
            <Stack spacing={0.6} alignItems="center">
              <Chip
                label="valentine confirmed"
                sx={{
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                  bgcolor: "rgba(232,191,200,0.22)",
                  border: "1px solid rgba(232,191,200,0.35)",
                  color: "text.primary",
                  fontSize: 12,
                }}
              />

              <Typography
                variant="h4"
                sx={{ fontWeight: 900, letterSpacing: -1.1, lineHeight: 1.05 }}
              >
                היידההה
              </Typography>

              <Typography color="text.secondary" fontSize={14}>
                🙂 כמובן שתגידי כן
              </Typography>
            </Stack>

            {/* שני GIFים בשורה אחת (ימין/שמאל) */}
            <Grid
              container
              spacing={1.6}
              sx={{ mt: 0.2, justifyContent: "center" }}
            >
              {[
                { src: "/gif-left.gif", alt: "celebration left" },
                { src: "/gif-right.gif", alt: "celebration right" },
              ].map((g) => (
                <Box>
                  <Box
                    sx={{
                      borderRadius: 3,
                      overflow: "hidden",
                      border: "1px solid rgba(0,0,0,0.08)",
                      background: "rgba(255,255,255,0.92)",
                      boxShadow: "0 14px 40px rgba(0,0,0,0.08)",
                      transition: "transform 200ms ease",
                      "&:hover": { transform: "translateY(-2px)" },
                    }}
                    onMouseEnter={() =>
                      confetti({
                        particleCount: 22,
                        spread: 60,
                        origin: { y: 0.8 },
                        colors: ["#e8bfc8", "#ffffff"],
                      })
                    }
                  >
                    {/* בלי aspect-ratio קשיח: נותנים לגובה להגביל, והתמונה נשמרת */}
                    <Box
                      component="img"
                      src={g.src}
                      alt={g.alt}
                      sx={{
                        width: "100%",
                        maxHeight: gifMaxH,
                        height: "auto",
                        display: "block",
                        objectFit: "contain", // לא חותך ולא מעוות
                        backgroundColor: "rgba(0,0,0,0.02)",
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Grid>

            <Stack
              direction="row"
              justifyContent="center"
              spacing={1}
              sx={{ mt: 0.8 }}
            >
              <Button
                variant="contained"
                color="primary"
                onClick={fireLuxuryConfetti}
                sx={{
                  borderRadius: 999,
                  px: 2.6,
                  py: 1.0,
                  boxShadow: "0 12px 34px rgba(0,0,0,0.22)",
                  fontSize: 13,
                }}
              >
                עוד חגיגה
              </Button>

              <Button
                variant="outlined"
                color="inherit"
                onClick={() => nav("/")}
                sx={{
                  borderRadius: 999,
                  px: 2.6,
                  py: 1.0,
                  borderColor: "rgba(0,0,0,0.18)",
                  backgroundColor: "rgba(255,255,255,0.8)",
                  fontSize: 13,
                }}
              >
                חזרה
              </Button>
            </Stack>
          </Stack>
        </Card>
      </Container>
    </>
  );
}
