import { Router } from 'express';
import usersRoutes from './usersRoutes.js';
import authenticationsRoutes from './authenticationsRoutes.js';
import profileRoutes from './profileRoutes.js';
import companiesRoutes from './companiesRoutes.js';
import categoriesRoutes from './categoriesRoutes.js';
import jobsRoutes from './jobsRoutes.js';
import applicationsRoutes from './applicationsRoutes.js';
import bookmarksRoutes from './bookmarksRoutes.js';
import documentsRoutes from './documentsRoutes.js'

const router = Router();

router.use('/users', usersRoutes);
router.use('/authentications', authenticationsRoutes);
router.use('/profile', profileRoutes);
router.use('/companies', companiesRoutes);
router.use('/categories', categoriesRoutes);
router.use('/jobs', jobsRoutes);
router.use('/applications', applicationsRoutes);
router.use('/', bookmarksRoutes);
router.use('/documents', documentsRoutes);

export default router;