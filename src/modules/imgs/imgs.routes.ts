import express, { Request, Response } from 'express';
import multer from 'multer';
import fs from 'fs-extra';
import { uploadImages } from './imageUpload';

const router = express.Router();
const uploadsDir = '/tmp';
fs.ensureDirSync(uploadsDir);

export const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
    cb(null, uploadsDir);
  },
  filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

export const someControllerFunction = async (req: Request, res: Response) :Promise<any>=> {
  try {
    const files = req.files as Express.Multer.File[];
    const result = await uploadImages(files, 'fourWays');
    return res.json({
      ...result,
      additionalData: 'Some other data',
    });
  } catch (error) {
    console.error('Controller error:', error);
    return res.status(500).json({
      status: false,
      message: 'Internal server error',
    });
  }
};

router.post("/upload-images",upload.any(),someControllerFunction)

export default router;