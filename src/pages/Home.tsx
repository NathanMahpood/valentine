import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Card, Container, Stack, Typography } from "@mui/material";
import Background from "../components/Background";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function Home() {
  const nav = useNavigate();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [i, setI] = useState(0);

  // תנועה אלגנטית – בורח אבל רגוע
  const orbit = useMemo(() => {
    const r = 90;
    return Array.from({ length: 16 }, (_, k) => {
      const a = (k / 16) * Math.PI * 2;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r };
    });
  }, []);

  const moveNo = () => {
    const box = cardRef.current;
    if (!box) return;

    const rect = box.getBoundingClientRect();
    const next = orbit[(i + 1) % orbit.length];
    setI((v) => (v + 1) % orbit.length);

    setPos({
      x: clamp(next.x, -rect.width / 2 + 140, rect.width / 2 - 140),
      y: clamp(next.y, -rect.height / 2 + 70, rect.height / 2 - 70),
    });
  };

  return (
    <>
      <Background />

      <Container
        maxWidth="sm"
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          px: 2,
        }}
      >
        <Card
          ref={cardRef}
          sx={{
            width: "100%",
            p: { xs: 3, sm: 4 },
            textAlign: "center",
            background: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255,79,135,0.22)",
            boxShadow: "0 40px 120px rgba(255,79,135,0.18)",
            borderRadius: 6,
          }}
        >
          <Stack spacing={2.2}>
            {/* כותרת – שורה אחת */}
            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                letterSpacing: -0.8,
                lineHeight: 1.05,
                fontSize: {
                  xs: "clamp(18px, 4.2vw, 28px)",
                  sm: "28px",
                },
                whiteSpace: "nowrap",
              }}
            >
             ?  דניאלה גריזלדה האם תצאי איתי 
            </Typography>

            <Typography
              sx={{
                color: "rgba(28,28,30,0.65)",
                fontSize: 16,
              }}
            >
             🙂 רמז : תנסי ללחוץ על "לא" אם ישלך אומץ
            </Typography>

            <Box sx={{ position: "relative", height: 140, mt: 1 }}>
              {/* YES */}
              <Button
                variant="contained"
                onClick={() => nav("/yay")}
                sx={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-130px)",
                  px: 4.5,
                  py: 1.5,
                  borderRadius: 999,
                  fontSize: 16,
                  fontWeight: 700,
                  background:
                    "linear-gradient(135deg, #ff4f87, #ff7fb0)",
                  boxShadow:
                    "0 18px 55px rgba(255,79,135,0.32)",
                }}
              >
                כן 💗
              </Button>

              {/* NO */}
              <Button
                variant="outlined"
                onMouseEnter={moveNo}
                onMouseMove={moveNo}
                sx={{
                  position: "absolute",
                  left: "50%",
                  transform: `translateX(50px) translate(${pos.x}px, ${pos.y}px)`,
                  px: 4.5,
                  py: 1.5,
                  borderRadius: 999,
                  fontSize: 16,
                  borderColor: "rgba(0,0,0,0.18)",
                  backgroundColor: "rgba(255,255,255,0.88)",
                  transition: "transform 180ms ease",
                }}
              >
                לא
              </Button>
             
            </Box>
          </Stack>
           <h1 style={{ fontSize: 12, marginTop: 10, color: "rgba(28,28,30,0.65)" }}>(ספיישל יום האהבה לגריזלדה)</h1>
        </Card>
      </Container>
    </>
  );
}
