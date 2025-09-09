import { Router } from "express";
import { checkToken } from "../../imports";
import userController from "./controller/user.controller";

const router: Router = Router();


router.get("/get-user-by-id/:userId", checkToken, userController.getUserById);

router.patch("/update-profile", checkToken, userController.updateUserProfile);

router.post("/switch-user", checkToken, userController.switchGhostMode);

router.put("/update-device-user", checkToken, userController.storeDeviceToken);



export default router;