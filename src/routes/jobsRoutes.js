import { Router } from 'express';
import JobsController from '../controllers/JobsController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validate from '../middlewares/validate.js';
import { jobSchema } from '../validator/jobsValidator.js';

const router = Router();

router.post('/', authMiddleware, validate(jobSchema), JobsController.postJob);
router.get('/', JobsController.getJobs);
router.get('/company/:companyId', JobsController.getJobsByCompanyId);
router.get('/category/:categoryId', JobsController.getJobsByCategoryId);
router.get('/:id', JobsController.getJobById);
router.put('/:id', authMiddleware, validate(jobSchema), JobsController.putJobById);
router.delete('/:id', authMiddleware, JobsController.deleteJobById);

export default router;