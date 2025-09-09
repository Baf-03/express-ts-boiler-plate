import { Request, Response } from "express";
import { sendResponse, asyncHandler, HttpError } from "../../../imports";
import userServices from "../services/user.services";
import userRepos from "../repos/user.repos";

class UserController {
  

    

    updateUserProfile = asyncHandler(async (req: Request, res: Response) => {
        const currentUserId = req.user?.id; // Assuming auth middleware sets req.user
        if (!currentUserId) {
            throw HttpError.unAuthorized();
        }
        if (!req.body) {
            throw HttpError.missingParameters("missing body!");
        }

        const { fullName, bio, phoneNumber, phoneCode, url,userName } = req.body;

        // Validate that at least one field is provided
        if (!fullName && !bio && !phoneNumber && !phoneCode && !url && !userName) {
            throw HttpError.missingParameters("At least one field must be provided to update");
        }

        // Validate phone number format if provided
        if (phoneNumber && !/^\+?[1-9]\d{1,14}$/.test(phoneNumber)) {
            throw HttpError.invalidContactNumber();
        }

        // Validate phone code if provided
        if (phoneCode && !/^\+\d{1,4}$/.test(phoneCode)) {
            throw HttpError.invalidParameters("Invalid phone code format");
        }

        // Validate URL format if provided
        if (url && !/^https?:\/\/[^\s/$.?#].[^\s]*$/.test(url)) {
            throw HttpError.invalidParameters("Invalid URL format");
        }

        const updatedUser = await userServices.updateUserProfile({
            userId: currentUserId,
            fullName,
            bio,
            phoneNumber,
            phoneCode,
            url,
            userName
        });

        return sendResponse(res, 200, "Profile updated successfully", updatedUser);
    });

    getUserById = asyncHandler(async (req: Request, res: Response) => {
        const { userId } = req.params;
        const user = await userRepos.findUserById(+userId);
        if (!user) {
            return sendResponse(res, 404, `unable to fetch user details with id ${userId}`)
        }
        return sendResponse(res, 200, "user details fetched!", user)
    });

   
    switchGhostMode = asyncHandler(async (req: Request, res: Response) => {
        const {id:userId} = req.user;
        const {mode} = req.body || {}
        
        const switchGhostMode = await userRepos.updateGhostMode(userId,mode);
        
        return sendResponse(res, 200, "user switched to ghost mode!", switchGhostMode);
    })


    storeDeviceToken  = asyncHandler(async (req: Request, res: Response) => {

        const {deviceToken} = req.body || {};

        if(!deviceToken){

            throw HttpError.missingParameters("device token missing!")

        }
        const {id:userId} = req.user;

        await userRepos.updateDeviceToken(userId,deviceToken);

        return sendResponse(res,200,"deviceToken updated!")
    })
    
}

export default new UserController();