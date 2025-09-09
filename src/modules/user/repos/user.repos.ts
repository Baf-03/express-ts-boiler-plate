import { prisma } from "../../../imports"

class UserRepository {

    findUsers = async ({ email, fullName, currentUserId, limit, offset }: {
        email?: string,
        fullName?: string,
        currentUserId: number,
        limit: number,
        offset: number
    }) => {
        const whereClause: any = {
            AND: [
                { id: { not: currentUserId } }, // Exclude current user
                { isEmailVerified: true }, // Only verified users
                { isVerifiedByAdmin: true } // Only admin-verified users
            ]
        };

        if (email) {
            whereClause.AND.push({ email: { contains: email, mode: 'insensitive' } });
        }

        if (fullName) {
            whereClause.AND.push({ fullName: { contains: fullName, mode: 'insensitive' } });
        }

        return await prisma.user.findMany({
            where: whereClause,
            select: {
                id: true,
                email: true,
                fullName: true,
                bio: true,
                url: true
            },
            take: limit,
            skip: offset,
            orderBy: { fullName: 'asc' }
        });
    }


   
    findUsersByIds = async (ids: number[]) => {
        return await prisma.user.findMany({
            where: { id: { in: ids } },
            select: {
                id: true,
                fullName: true,
                url: true
            }
        });
    }

    findUserById = async (userId: number) => {
        return await prisma.user.findUnique({
            where: { id: userId }
        });
    }

    updateUserProfile = async ({ userId, fullName, bio, phoneNumber, phoneCode, url, userName }: {
        userId: number,
        fullName?: string,
        bio?: string,
        phoneNumber?: string,
        phoneCode?: string,
        url?: string,
        userName?: string
    }) => {
        return await prisma.user.update({
            where: { id: userId },
            data: {
                fullName: fullName ?? undefined,
                bio: bio ?? undefined,
                phoneNumber: phoneNumber ?? undefined,
                phoneCode: phoneCode ?? undefined,
                url: url ?? undefined,
                updatedAt: new Date(),
                userName: userName ?? undefined
            },
            select: {
                id: true,
                email: true,
                fullName: true,
                userName: true,
                bio: true,
                phoneNumber: true,
                phoneCode: true,
                url: true,
                updatedAt: true
            }
        });
    }

   

    updateGhostMode = async (userId: number, mode?: boolean) => {
        return await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                ghostMode: mode || false
            }
        })
    }

   

    async updateDeviceToken(userId:number,deviceToken:string){
        return await prisma.user.update({
            where:{
                id:userId
            },
            data:{
                deviceToken
            }
        })
    }
}

export default new UserRepository();