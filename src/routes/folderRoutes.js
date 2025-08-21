import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import { createFolder, getFolders, getFolderContents, updateFolder, deleteFolder } from '../controllers/folderController.js';

const router = express.Router();

router.use(authenticate);

router.post('/', createFolder);
router.get('/', getFolders);           
router.get('/:id', getFolderContents);
router.put('/:id', updateFolder);
router.delete('/:id', deleteFolder);

export default router;
