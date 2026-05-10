import { Routes, Route, Navigate } from "react-router-dom";
import { useSocket } from "@/hooks/useSocket";
import MainMenu from "@/pages/MainMenu";
import EnterName from "@/pages/EnterName";
import CreateRoom from "@/pages/CreateRoom";
import JoinRoom from "@/pages/JoinRoom";
import Lobby from "@/pages/Lobby";
import RoleReveal from "@/pages/RoleReveal";
import NightPhase from "@/pages/NightPhase";
import DayReveal from "@/pages/DayReveal";
import DayVote from "@/pages/DayVote";
import GameOver from "@/pages/GameOver";

function SocketRoot() {
  useSocket();
  return null;
}

export default function App() {
  return (
    <>
      <SocketRoot />
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/enter-name" element={<EnterName />} />
        <Route path="/create" element={<CreateRoom />} />
        <Route path="/join" element={<JoinRoom />} />
        <Route path="/lobby" element={<Lobby />} />
        <Route path="/role" element={<RoleReveal />} />
        <Route path="/night" element={<NightPhase />} />
        <Route path="/day-reveal" element={<DayReveal />} />
        <Route path="/vote" element={<DayVote />} />
        <Route path="/over" element={<GameOver />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
