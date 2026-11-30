import { Router } from 'express';
import ApplicationsController from '../controllers/ApplicationsController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validate from '../middlewares/validate.js';
import { postApplicationSchema, putApplicationSchema } from '../validator/applicationsValidator.js';

const router = Router();

router.post('/', authMiddleware, validate(postApplicationSchema), ApplicationsController.postApplication);
router.get('/', authMiddleware, ApplicationsController.getApplications);
router.get('/user/:userId', authMiddleware, ApplicationsController.getApplicationsByUserId);
router.get('/job/:jobId', authMiddleware, ApplicationsController.getApplicationsByJobId);
router.get('/:id', authMiddleware, ApplicationsController.getApplicationById);
router.put('/:id', authMiddleware, validate(putApplicationSchema), ApplicationsController.putApplicationById);
router.delete('/:id', authMiddleware, ApplicationsController.deleteApplicationById);

export default router;