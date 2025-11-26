import path from "path";
import fs from "fs";

interface FileOperationResult {
  status: "success" | "error";
  message: string;
}

/**
 * Extract filename with extension from path
 */
export function getFileName(filePath: string): string {
  const { name, ext } = path.parse(filePath);
  return `${name}${ext}`;
}

/**
 * Get full file path in uploads directory
 */
export function getFilePath(fileName: string): string {
  return path.resolve(process.cwd(), "src", "public", "uploads", "files", fileName);
}

/**
 * Remove file from filesystem
 */
export async function removeFile(filePathOrName: string): Promise<FileOperationResult> {
  try {
    const fileName = getFileName(filePathOrName);
    if (!fileName) {
      return { status: "error", message: "Invalid file name" };
    }

    const filePath = getFilePath(fileName);

    await fs.promises.access(filePath, fs.constants.F_OK);
    await fs.promises.unlink(filePath);

    return { status: "success", message: "File deleted successfully" };
  } catch (err: unknown) {
    const error = err as NodeJS.ErrnoException;
    if (error.code === "ENOENT") {
      return { status: "error", message: "File not found" };
    }
    return { status: "error", message: error.message || "Unknown error" };
  }
}

/**
 * Check if file exists
 */
export async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.promises.access(filePath, fs.constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

// Legacy class export for backward compatibility
export class File {
  static getFileName = async (file: string) => getFileName(file);
  static getFilePath = async (fileName: string) => getFilePath(fileName);
  static removeFileFromFs = async (params: string) => removeFile(params);
}

