import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs-extra';
import dotenv from 'dotenv';

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Define types for the upload result
export interface UploadResult {
  status: boolean;
  message: string;
  urls: string[];
}

// Define type for multer file
interface MulterFile {
  path: string;
  originalname: string;
  [key: string]: any;
}

// Reusable image upload function
export const uploadImages = async (files: MulterFile[], folder: string = 'project1'): Promise<UploadResult> => {
  try {
    if (!files || files.length === 0) {
      throw new Error('No files provided');
    }

    // Deduplicate files based on their paths
    const uniqueFiles = Array.from(new Map(files.map(file => [file.path, file])).values());

    const uploadPromises = uniqueFiles.map(async (file: MulterFile) => {
      try {
        const result = await cloudinary.uploader.upload(file.path, {
          folder,
        });
        return result.secure_url;
      } catch (error) {
        throw error;
      }
    });

    const imageUrls = await Promise.all(uploadPromises);

    // Delete files only after all uploads are complete
    await Promise.all(uniqueFiles.map(file => fs.unlink(file.path).catch(() => {})));

    return {
      status: true,
      message: 'Images uploaded successfully',
      urls: imageUrls,
    };
  } catch (error) {
    throw new Error(`Image upload failed: ${(error as Error).message}`);
  }
};