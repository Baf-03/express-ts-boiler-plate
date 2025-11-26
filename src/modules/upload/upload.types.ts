export interface UploadResult {
  status: boolean;
  message: string;
  urls: string[];
}

export interface MulterFile {
  path: string;
  originalname: string;
  mimetype: string;
  size: number;
  [key: string]: unknown;
}

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

