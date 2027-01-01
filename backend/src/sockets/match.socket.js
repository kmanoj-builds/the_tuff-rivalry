export function registerMatchSocketHandlers(io, socket) {
  socket.on("match:join", (matchId) => {
    if (!matchId || typeof matchId !== "string") return;
    socket.join(`match:${matchId}`);
  });

  socket.on("match:leave", (matchId) => {
    if (!matchId || typeof matchId !== "string") return;
    socket.leave(`match:${matchId}`);
  });
}

export function emitToMatch(io, matchId, event, payload) {
  io.to(`match:${matchId}`).emit(event, payload);
}
