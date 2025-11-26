export interface UpdateProfileData {
  userId: number;
  fullName?: string;
  userName?: string;
  bio?: string;
  phoneNumber?: string;
  phoneCode?: string;
  url?: string;
}

export interface UserSearchParams {
  email?: string;
  fullName?: string;
  currentUserId: number;
  limit: number;
  offset: number;
}

export interface UserPublicInfo {
  id: number;
  email: string;
  fullName: string | null;
  userName: string | null;
  bio: string | null;
  url: string | null;
}

