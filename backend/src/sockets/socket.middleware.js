/**
 * Socket.IO connection middleware.
 * Will distinguish authenticated members vs guest live-score viewers.
 */
export function socketMiddleware(socket, next) {
  socket.data.isGuest = true;
  socket.data.user = null;
  next();
}
