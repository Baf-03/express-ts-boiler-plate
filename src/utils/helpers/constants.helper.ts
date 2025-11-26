/**
 * Default user select fields for Prisma queries
 */
export const userSelectFields = {
  id: true,
  fullName: true,
  email: true,
  deviceToken: true,
  online: true,
  url: true,
  userName: true,
  socketId: true,
} as const;

/**
 * Anonymous user placeholder data
 */
export const anonymousUserData = {
  id: "*&^%",
  fullName: "Anonymous",
  url: "https://res.cloudinary.com/dvar7cppo/image/upload/v1755498666/fourWays/jvlyn9n49h1sjpqkiodg.png",
  online: false,
} as const;

// Legacy exports for backward compatibility
export const userInfo = userSelectFields;
export const AnonymousData = anonymousUserData;

