import { NextFunction, Request, Response } from "express";
import { decryptToken, HttpError, prisma } from "./../imports";
import { asyncHandler } from "./async";

interface TokenPayload {
  id: number;
  email: string;
  roles: string;
  isVerified: boolean;
}

const checkToken = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { authorization } = req.headers;
    
    if (!authorization?.startsWith("Bearer ")) {
      throw HttpError.invalidTokens();
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      throw HttpError.invalidTokens();
    }

    const decoded = decryptToken(token) as TokenPayload | null;
    if (!decoded?.id) {
      throw HttpError.customError({
        message: "Token is expired or invalid",
        errorCode: "token-expired",
        statusCode: 401,
      });
    }

    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    
    if (!user) {
      throw HttpError.invalidTokens();
    }

    if (!user.isVerifiedByAdmin) {
      throw HttpError.unAuthorized("Account has been disabled");
    }

    req.user = user;
    next();
  }
);

export { checkToken };
