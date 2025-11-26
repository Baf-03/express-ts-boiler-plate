import { registerSocketEvents } from "../../../imports";

registerSocketEvents((socket, io, wrap) => {

  socket.on('private:joinConversation', wrap(async (socket, io, ...args) => {

    const { otherUserId } = (args[0] || {}) as { otherUserId?: number };

    console.log("hello i am working", otherUserId);

    socket.emit('user-status', { message: "status retrieved successfully!" });
    
  }));
});