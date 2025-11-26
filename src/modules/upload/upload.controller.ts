import { Request, Response, asyncHandler, sendResponse, HttpError } from "../../imports";
import { uploadImages } from "./upload.service";

class UploadController {
  /**
   * Upload multiple images
   */
  uploadImages = asyncHandler(async (req: Request, res: Response) => {
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      throw HttpError.missingParameters("No files provided");
    }

    const result = await uploadImages(files, "fourWays");

    return sendResponse(res, 200, result.message, { urls: result.urls });
  });
}

export default new UploadController();

