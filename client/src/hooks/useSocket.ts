import { useEffect } from "react";
import { connectSocket, getSocket } from "@/services/socket";
import { useGameStore } from "@/store/gameStore";
import { usePlayerStore } from "@/store/playerStore";
import { useRoomStore } from "@/store/roomStore";
import type { DayStartedPayload, GamePhase, PublicPlayer, Role, RoomSettings } from "@/types/game.types";

export function useSocket(): void {
  useEffect(() => {
    const socket = connectSocket();
    useRoomStore.getState().setSocket(socket);

    const onRoomUpdated = (payload: {
      roomCode: string;
      players: PublicPlayer[];
      phase?: GamePhase;
      round?: number;
      settings?: RoomSettings;
    }) => {
      useRoomStore.getState().setRoomCode(payload.roomCode);
      useGameStore.getState().setPlayers(payload.players);
      if (payload.settings) useGameStore.getState().setSettings(payload.settings);
      if (payload.phase !== undefined) useGameStore.getState().setPhase(payload.phase);
      if (payload.round !== undefined) useGameStore.getState().setRound(payload.round);
    };

    const onRole = (payload: { role: Role; partners: { id: string; name: string }[] }) => {
      usePlayerStore.getState().setRole(payload.role);
      usePlayerStore.getState().setPartners(payload.partners ?? []);
    };

    const onNight = (payload: { round: number }) => {
      useGameStore.getState().setRound(payload.round);
      useGameStore.getState().setNightActionTargets([]);
      useGameStore.getState().setVotes({});
    };

    const onMafiaTurn = (payload: { alivePlayers: PublicPlayer[] }) => {
      useGameStore.getState().setNightActionTargets(payload.alivePlayers);
    };

    const onDoctorTurn = (payload: { alivePlayers: PublicPlayer[] }) => {
      useGameStore.getState().setNightActionTargets(payload.alivePlayers);
    };

    const onDayStarted = (payload: DayStartedPayload) => {
      useGameStore.getState().setLastDayStarted(payload);
      useGameStore.getState().setVotes({});
      useGameStore.getState().setLastVotedOut(null);
    };

    const onVotes = (payload: { votes: Record<string, string> }) => {
      useGameStore.getState().setVotes(payload.votes);
    };

    const onVotedOut = (payload: { playerId: string; role: Role }) => {
      useGameStore.getState().setLastVotedOut(payload);
    };

    const onGameOver = (payload: { winner: "mafia" | "civilians"; mafia: { id: string; name: string }[] }) => {
      useGameStore.getState().setWinner(payload.winner);
      useGameStore.getState().setMafiaReveal(payload.mafia);
      useGameStore.getState().setPhase("game_over");
    };

    const onError = (payload: { message: string }) => {
      console.error(payload.message);
    };

    socket.on("room_updated", onRoomUpdated);
    socket.on("role_assigned", onRole);
    socket.on("night_started", onNight);
    socket.on("mafia_turn", onMafiaTurn);
    socket.on("doctor_turn", onDoctorTurn);
    socket.on("day_started", onDayStarted);
    socket.on("vote_updated", onVotes);
    socket.on("player_voted_out", onVotedOut);
    socket.on("game_over", onGameOver);
    socket.on("error", onError);

    return () => {
      socket.off("room_updated", onRoomUpdated);
      socket.off("role_assigned", onRole);
      socket.off("night_started", onNight);
      socket.off("mafia_turn", onMafiaTurn);
      socket.off("doctor_turn", onDoctorTurn);
      socket.off("day_started", onDayStarted);
      socket.off("vote_updated", onVotes);
      socket.off("player_voted_out", onVotedOut);
      socket.off("game_over", onGameOver);
      socket.off("error", onError);
    };
  }, []);
}

export function disconnectSocket(): void {
  getSocket().disconnect();
}
