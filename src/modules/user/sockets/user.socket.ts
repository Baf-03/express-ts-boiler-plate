import { Server as SocketServer, Socket } from "socket.io";
import authController from "../../auth/repos/auth.repos";



const setupUserStatusHandler = (io: SocketServer, socket: Socket) => {
   
  
  socket.on("get-user-status", async ( userId,callback) => {
    try{
      const data = await authController.idExist(userId);
      return socket.emit(`user-status-${userId}`,{status:data?.online,message:"status retrieved successfully!"});
    }
    catch(err){
       return socket.emit("error",{message:"something went wrong"});
    }
   
  });
};

export default setupUserStatusHandler;