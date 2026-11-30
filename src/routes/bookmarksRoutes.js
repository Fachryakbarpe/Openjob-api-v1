import { Router } from 'express';
import BookmarksController from '../controllers/BookmarksController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/jobs/:jobId/bookmark', authMiddleware, BookmarksController.postBookmark);
router.get('/bookmarks', authMiddleware, BookmarksController.getUserBookmarks);
router.get('/jobs/:jobId/bookmark/:id', authMiddleware, BookmarksController.getBookmarkById);
router.delete('/jobs/:jobId/bookmark', authMiddleware, BookmarksController.deleteBookmark);

export default router;