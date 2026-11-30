import { Router } from 'express';
import CompaniesController from '../controllers/CompaniesController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validate from '../middlewares/validate.js';
import { companySchema } from '../validator/companiesValidator.js';

const router = Router();

router.post('/', authMiddleware, validate(companySchema), CompaniesController.postCompany);
router.get('/', CompaniesController.getCompanies);
router.get('/:id', CompaniesController.getCompanyById);
router.put('/:id', authMiddleware, validate(companySchema), CompaniesController.putCompanyById);
router.delete('/:id', authMiddleware, CompaniesController.deleteCompanyById);

export default router;