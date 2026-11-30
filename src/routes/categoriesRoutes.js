import { Router } from 'express';
import CategoriesController from '../controllers/CategoriesController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validate from '../middlewares/validate.js';
import { categorySchema } from '../validator/categoriesValidator.js';

const router = Router();

router.post('/', authMiddleware, validate(categorySchema), CategoriesController.postCategory);
router.get('/', CategoriesController.getCategories);
router.get('/:id', CategoriesController.getCategoryById);
router.put('/:id', authMiddleware, validate(categorySchema), CategoriesController.putCategoryById);
router.delete('/:id', authMiddleware, CategoriesController.deleteCategoryById);

export default router;