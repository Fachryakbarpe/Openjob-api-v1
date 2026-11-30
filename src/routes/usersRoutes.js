import { Router } from 'express';
import UsersController from '../controllers/UsersController.js';
import validate from '../middlewares/validate.js';
import { postUserSchema } from '../validator/usersValidator.js';

const router = Router();
router.post('/', validate(postUserSchema), UsersController.postUser);
router.get('/:id', UsersController.getUserById);

export default router;