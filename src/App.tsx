import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Yay from "./pages/Yay.tsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/yay" element={<Yay />} />
    </Routes>
  );
}
