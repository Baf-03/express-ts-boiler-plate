import { HttpError } from "../../../imports";
import userRepository from "../repos/user.repos";

class UserServices {

   
   

    async updateUserProfile({ userId, fullName, bio, phoneNumber, phoneCode, url, userName }: {
        userId: number,
        fullName?: string,
        bio?: string,
        phoneNumber?: string,
        phoneCode?: string,
        url?: string,
        userName?: string
    }) {
        try {
            // Check if user exists
            const userExists = await userRepository.findUserById(userId);
            if (!userExists) {
                throw HttpError.notFound("User not found");
            }

            // Update profile
            const updatedUser = await userRepository.updateUserProfile({
                userId,
                fullName,
                bio,
                phoneNumber,
                phoneCode,
                userName,
                url
            });

            return {
                id: updatedUser.id,
                email: updatedUser.email,
                fullName: updatedUser.fullName,
                userName: updatedUser.userName,
                bio: updatedUser.bio,
                phoneNumber: updatedUser.phoneNumber,
                phoneCode: updatedUser.phoneCode,
                url: updatedUser.url,
                updatedAt: updatedUser.updatedAt
            };
        } catch (error) {
            if (error instanceof HttpError) {
                throw error;
            }
            throw HttpError.databaseError("Failed to update user profile");
        }
    }

   
}

export default new UserServices();