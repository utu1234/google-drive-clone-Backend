// backend/src/routes/fileRoutes.js
import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import { uploadFile, downloadFile, shareFile, createPublicLink } from '../controllers/fileController.js';
import multer from 'multer';
const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();
router.use(authenticate);

router.post('/upload', upload.array('files'), uploadFile);
router.get('/download/:id', downloadFile);
router.post('/share', shareFile);
router.post('/public-link', createPublicLink);

export default router;
