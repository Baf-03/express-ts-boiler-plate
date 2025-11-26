import { Router } from "../../imports";
import multer from "multer";
import fs from "fs-extra";
import UploadController from "./upload.controller";

const router = Router();

// Ensure uploads directory exists
const uploadsDir = "/tmp";
fs.ensureDirSync(uploadsDir);

// Multer configuration
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (_req, file, cb) => {
    // Only allow images
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Routes
router.post("/upload-images", upload.array("images", 10), UploadController.uploadImages);

export default router;

