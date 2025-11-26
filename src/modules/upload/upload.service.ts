import { v2 as cloudinary } from "cloudinary";
import fs from "fs-extra";
import { UploadResult } from "./upload.types";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload multiple images to Cloudinary
 */
export async function uploadImages(
  files: Express.Multer.File[],
  folder = "uploads"
): Promise<UploadResult> {
  if (!files || files.length === 0) {
    throw new Error("No files provided");
  }

  // Deduplicate files based on their paths
  const uniqueFiles = Array.from(
    new Map(files.map((file) => [file.path, file])).values()
  );

  try {
    // Upload all files
    const uploadPromises = uniqueFiles.map(async (file) => {
      const result = await cloudinary.uploader.upload(file.path, { folder });
      return result.secure_url;
    });

    const imageUrls = await Promise.all(uploadPromises);

    // Clean up temp files
    await Promise.all(
      uniqueFiles.map((file) => fs.unlink(file.path).catch(() => {}))
    );

    return {
      status: true,
      message: "Images uploaded successfully",
      urls: imageUrls,
    };
  } catch (error) {
    // Clean up temp files on error
    await Promise.all(
      uniqueFiles.map((file) => fs.unlink(file.path).catch(() => {}))
    );

    throw new Error(`Image upload failed: ${(error as Error).message}`);
  }
}

/**
 * Delete image from Cloudinary by public ID
 */
export async function deleteImage(publicId: string): Promise<boolean> {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === "ok";
  } catch {
    return false;
  }
}

