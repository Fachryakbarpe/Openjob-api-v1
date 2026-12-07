import { Router } from 'express';
import DocumentsController from '../controllers/DocumentsController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import uploadDocumentMiddleware from '../middlewares/uploadMiddleware.js';

const router = Router();

router.post('/', authMiddleware, uploadDocumentMiddleware, DocumentsController.postDocument);
router.get('/', DocumentsController.getDocuments);
router.get('/:id', DocumentsController.getDocumentById);
router.delete('/:id', authMiddleware, DocumentsController.deleteDocumentById);

export default router;