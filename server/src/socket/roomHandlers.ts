import type { Socket } from "socket.io";
import { randomUUID } from "crypto";
import type { RoomState, ServerPlayer } from "../types/game.types";
import { deleteRoom, getRoom, listRooms, setRoom } from "../rooms/roomManager";
import { generateRoomCode } from "../utils/generateCode";
import type { GameServer } from "./index";
import { publicPlayers } from "./playerPublic";
import { clearDiscussionTimer } from "./discussionTimers";

function uniqueCode(): string {
  let code = generateRoomCode();
  while (listRooms().has(code)) {
    code = generateRoomCode();
  }
  return code;
}

export function registerRoomHandlers(io: GameServer, socket: Socket): void {
  socket.on("create_room", (payload) => {
    const code = uniqueCode();
    const player: ServerPlayer = {
      id: randomUUID(),
      socketId: socket.id,
      name: payload.playerName.trim(),
      role: null,
      isAlive: true,
      isHost: true,
      hasVotedNight: false,
      hasVotedDay: false,
    };
    const room: RoomState = {
      code,
      hostSocketId: socket.id,
      players: new Map([[player.id, player]]),
      phase: "lobby",
      round: 0,
      settings: {
        maxPlayers: payload.maxPlayers ?? 10,
        isPublic: payload.isPublic ?? false,
        discussionSeconds: Math.min(300, Math.max(60, payload.discussionSeconds ?? 180)),
        voteSeconds: 120,
        cameraRequired: payload.cameraRequired ?? false,
      },
      nightMafiaTargetId: null,
      nightDoctorSaveId: null,
      mafiaNightVotes: new Map(),
      dayVotes: new Map(),
      winner: null,
      dailyRoomUrl: null,
    };
    setRoom(code, room);
    socket.join(code);
    io.to(code).emit("room_updated", {
      roomCode: code,
      players: publicPlayers(room),
      settings: room.settings,
    });
  });

  socket.on("join_room", (payload) => {
    const roomCode = payload.roomCode.toUpperCase();
    const room = getRoom(roomCode);
    if (!room) {
      socket.emit("error", { message: "Room not found" });
      return;
    }
    if (room.players.size >= room.settings.maxPlayers) {
      socket.emit("error", { message: "Room is full" });
      return;
    }
    const player: ServerPlayer = {
      id: randomUUID(),
      socketId: socket.id,
      name: payload.playerName.trim(),
      role: null,
      isAlive: true,
      isHost: false,
      hasVotedNight: false,
      hasVotedDay: false,
    };
    room.players.set(player.id, player);
    socket.join(roomCode);
    io.to(roomCode).emit("room_updated", {
      roomCode,
      players: publicPlayers(room),
      settings: room.settings,
    });
  });

  socket.on("leave_room", (payload) => {
    const roomCode = payload.roomCode.toUpperCase();
    const room = getRoom(roomCode);
    socket.leave(roomCode);
    clearDiscussionTimer(roomCode);
    if (!room) return;
    for (const [id, p] of room.players) {
      if (p.socketId === socket.id) {
        room.players.delete(id);
        break;
      }
    }
    if (room.players.size === 0) {
      deleteRoom(roomCode);
    } else {
      io.to(roomCode).emit("room_updated", {
        roomCode,
        players: publicPlayers(room),
        settings: room.settings,
      });
    }
  });
}
