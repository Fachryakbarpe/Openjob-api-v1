import { Router } from 'express';
import ProfileController from '../controllers/ProfileController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', authMiddleware, ProfileController.getProfile);
router.get('/applications', authMiddleware, ProfileController.getProfileApplications);
router.get('/bookmarks', authMiddleware, ProfileController.getProfileBookmarks);

export default router;