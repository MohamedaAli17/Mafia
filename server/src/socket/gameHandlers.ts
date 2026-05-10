import type { Socket } from "socket.io";
import { assignRoles } from "../game/roleAssignment";
import { getRoleComposition } from "../game/roleComposition";
import { resolveNight } from "../game/nightResolution";
import { pickMajorityElimination, tallyDayVotes } from "../game/voteResolution";
import { checkWinCondition } from "../game/winCondition";
import { getRoom } from "../rooms/roomManager";
import type { GameServer } from "./index";
import type { PublicPlayer, Role, RoomState, ServerPlayer } from "../types/game.types";
import { publicPlayers, toPublicPlayer } from "./playerPublic";
import { clearDiscussionTimer, scheduleDiscussionEnd } from "./discussionTimers";

function emitRoom(io: GameServer, room: RoomState): void {
  io.to(room.code).emit("room_updated", {
    roomCode: room.code,
    players: publicPlayers(room),
    phase: room.phase,
    round: room.round,
    settings: room.settings,
  });
}

function aliveMafia(room: RoomState): ServerPlayer[] {
  return [...room.players.values()].filter((p) => p.isAlive && p.role === "mafia");
}

function killTargets(room: RoomState): PublicPlayer[] {
  return [...room.players.values()]
    .filter((p) => p.isAlive && p.role !== "mafia")
    .map(toPublicPlayer);
}

function doctorProtectTargets(room: RoomState): PublicPlayer[] {
  return [...room.players.values()].filter((p) => p.isAlive).map(toPublicPlayer);
}

function emitMafiaTurn(io: GameServer, room: RoomState): void {
  const targets = killTargets(room);
  for (const m of aliveMafia(room)) {
    io.sockets.sockets.get(m.socketId)?.emit("mafia_turn", { alivePlayers: targets });
  }
}

function emitDoctorTurn(io: GameServer, room: RoomState): void {
  const targets = doctorProtectTargets(room);
  for (const p of [...room.players.values()]) {
    if (p.isAlive && p.role === "doctor") {
      io.sockets.sockets.get(p.socketId)?.emit("doctor_turn", { alivePlayers: targets });
    }
  }
}

function mafiaPartners(room: RoomState, self: ServerPlayer): { id: string; name: string }[] {
  return [...room.players.values()]
    .filter((p) => p.id !== self.id && p.role === "mafia")
    .map((p) => ({ id: p.id, name: p.name }));
}

function emitGameOver(io: GameServer, room: RoomState, winner: "mafia" | "civilians"): void {
  room.phase = "game_over";
  room.winner = winner;
  clearDiscussionTimer(room.code);
  const mafia = [...room.players.values()]
    .filter((p) => p.role === "mafia")
    .map((p) => ({ id: p.id, name: p.name }));
  io.to(room.code).emit("game_over", { winner, mafia });
  emitRoom(io, room);
}

function resolveNightAndStartDay(io: GameServer, room: RoomState): void {
  const { eliminatedId, wasProtected } = resolveNight({
    mafiaTargetId: room.nightMafiaTargetId,
    doctorSaveId: room.nightDoctorSaveId,
  });

  let eliminated: { id: string; name: string; role: Role } | null = null;
  let role: Role | null = null;

  if (eliminatedId) {
    const victim = room.players.get(eliminatedId);
    if (victim && victim.role) {
      victim.isAlive = false;
      eliminated = { id: victim.id, name: victim.name, role: victim.role };
      role = victim.role;
    }
  } else if (wasProtected && room.nightMafiaTargetId) {
    const saved = room.players.get(room.nightMafiaTargetId);
    role = saved?.role ?? null;
  }

  const winner = checkWinCondition([...room.players.values()]);
  if (winner) {
    emitGameOver(io, room, winner);
    return;
  }

  io.to(room.code).emit("day_started", {
    eliminated,
    wasProtected,
    role,
  });

  room.phase = "day_discussion";
  room.nightMafiaTargetId = null;
  room.nightDoctorSaveId = null;
  room.mafiaNightVotes = new Map();
  emitRoom(io, room);
  scheduleDiscussionEnd(io, room.code, room.settings.discussionSeconds * 1000);
}

function startNightLoop(io: GameServer, room: RoomState): void {
  room.phase = "night_mafia";
  room.nightMafiaTargetId = null;
  room.nightDoctorSaveId = null;
  room.mafiaNightVotes = new Map();
  room.dayVotes = new Map();
  io.to(room.code).emit("night_started", { round: room.round });
  emitRoom(io, room);
  emitMafiaTurn(io, room);
}

export function registerGameHandlers(io: GameServer, socket: Socket): void {
  socket.on("start_game", (payload) => {
    const room = getRoom(payload.roomCode);
    if (!room || room.hostSocketId !== socket.id) {
      socket.emit("error", { message: "Cannot start game" });
      return;
    }
    const players = [...room.players.values()];
    const composition = getRoleComposition(players.length);
    if (!composition) {
      socket.emit("error", {
        message: "Player count must be 5, 6, 7, 8, or 10 for this build.",
      });
      return;
    }

    const roles = assignRoles({
      players,
      mafiaCount: composition.mafia,
      doctorCount: composition.doctor,
    });

    for (const p of players) {
      p.role = roles.get(p.id) ?? "civilian";
      const s = io.sockets.sockets.get(p.socketId);
      const partners = p.role === "mafia" ? mafiaPartners(room, p) : [];
      s?.emit("role_assigned", { role: p.role, partners });
    }

    room.round = 1;
    room.phase = "night_mafia";
    room.nightMafiaTargetId = null;
    room.nightDoctorSaveId = null;
    room.mafiaNightVotes = new Map();
    room.dayVotes = new Map();

    io.to(room.code).emit("night_started", { round: room.round });
    emitRoom(io, room);
    emitMafiaTurn(io, room);
  });

  socket.on("night_mafia_vote", (payload) => {
    const room = getRoom(payload.roomCode);
    if (!room || room.phase !== "night_mafia") {
      socket.emit("error", { message: "Invalid night phase" });
      return;
    }
    const voter = [...room.players.values()].find((p) => p.socketId === socket.id);
    if (!voter?.isAlive || voter.role !== "mafia") {
      socket.emit("error", { message: "Only living Mafia may vote" });
      return;
    }

    room.mafiaNightVotes.set(voter.id, payload.targetId);
    const mafia = aliveMafia(room);
    if (room.mafiaNightVotes.size < mafia.length) return;

    const targets = new Set(room.mafiaNightVotes.values());
    if (targets.size !== 1) {
      room.mafiaNightVotes.clear();
      for (const m of mafia) {
        io.sockets.sockets.get(m.socketId)?.emit("error", {
          message: "All Mafia must choose the same target. Try again.",
        });
      }
      emitMafiaTurn(io, room);
      return;
    }

    room.nightMafiaTargetId = [...targets][0]!;
    room.mafiaNightVotes.clear();

    const doctorAlive = [...room.players.values()].some((p) => p.isAlive && p.role === "doctor");
    if (doctorAlive) {
      room.phase = "night_doctor";
      emitRoom(io, room);
      emitDoctorTurn(io, room);
    } else {
      room.nightDoctorSaveId = null;
      resolveNightAndStartDay(io, room);
    }
  });

  socket.on("night_doctor_save", (payload) => {
    const room = getRoom(payload.roomCode);
    if (!room || room.phase !== "night_doctor") {
      socket.emit("error", { message: "Invalid night phase" });
      return;
    }
    const doctor = [...room.players.values()].find((p) => p.socketId === socket.id);
    if (!doctor?.isAlive || doctor.role !== "doctor") {
      socket.emit("error", { message: "Only the Doctor may protect" });
      return;
    }

    room.nightDoctorSaveId = payload.targetId;
    resolveNightAndStartDay(io, room);
  });

  socket.on("day_vote", (payload) => {
    const room = getRoom(payload.roomCode);
    if (!room || room.phase !== "day_vote") {
      socket.emit("error", { message: "Invalid vote phase" });
      return;
    }
    const voter = [...room.players.values()].find((p) => p.socketId === socket.id);
    if (!voter?.isAlive) return;

    room.dayVotes.set(voter.id, payload.targetId);
    io.to(room.code).emit("vote_updated", {
      votes: Object.fromEntries(room.dayVotes),
    });

    const alive = [...room.players.values()].filter((p) => p.isAlive);
    if (room.dayVotes.size < alive.length) return;

    const tallies = tallyDayVotes(room.dayVotes);
    const eliminatedId = pickMajorityElimination(tallies, alive.length);
    room.dayVotes = new Map();

    if (eliminatedId) {
      const victim = room.players.get(eliminatedId);
      if (victim && victim.role) {
        io.to(room.code).emit("player_voted_out", {
          playerId: victim.id,
          role: victim.role,
        });
        victim.isAlive = false;
      }
    }

    const winner = checkWinCondition([...room.players.values()]);
    if (winner) {
      emitGameOver(io, room, winner);
      return;
    }

    room.round += 1;
    startNightLoop(io, room);
  });
}
