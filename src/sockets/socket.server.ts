import { Socket, Server as SocketServer } from "socket.io";
import jwt, { JwtPayload } from "jsonwebtoken";
import { appConfig, prisma } from "../imports";
import setupUserStatusHandler from "../modules/user/sockets/user.socket";

export let onlineUsers = new Map();

interface AuthPayload extends JwtPayload {
  userId: number;
}


const setupSocket = (io: SocketServer) => {
  
  io.use((socket, next) => {
      const token = socket.handshake.auth.token || socket?.handshake?.headers?.authorization?.split(" ")[1];
      if (!token) {
        return next(new Error("Authentication token require !"));
      }
      console.log("tokenasdasd$,",token)
      try {
        const decoded = jwt.verify(token, appConfig.jwtSecret || "your-secret-key") as AuthPayload;

        socket.data.userId = decoded.id;
        next();
      } catch (error) {
        next(new Error("Invalid authentication token1"));
      }
    });
    
  io.on("connection", (socket) => {

    console.log(`User connected: ${socket.id}`);

    const userId = socket?.data?.userId;
    console.log("userId",userId)
    io.emit(`user-status-${userId}`, { online: true, message: "status retrieved successfully!" });
    
    prisma.user.update({
      where: {
        id: userId
      },
      data: {
        online: true,
        socketId:socket.id
      }
    }).catch(err => { console.error("Unable to update user location in DB!", err);});

    // Set up event handlers
   
      setupUserStatusHandler(io, socket);

    

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);

      io.emit(`user-status-${userId}`, { online: false, message: "status retrieved successfully!" });

      prisma.user.update({
        where: {
          id: userId
        },
        data: {
          online: false,
          socketId:null
        }
      }).catch(err => {console.error("Unable to update user location in DB!", err);});

    });

  });
};
export default setupSocket;