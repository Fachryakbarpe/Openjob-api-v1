import { Router } from 'express';
import AuthenticationsController from '../controllers/AuthenticationsController.js';
import validate from '../middlewares/validate.js';
import {
  postAuthenticationSchema,
  putAuthenticationSchema,
  deleteAuthenticationSchema,
} from '../validator/authenticationsValidator.js';

const router = Router();

router.post('/', validate(postAuthenticationSchema), AuthenticationsController.postAuthentication);
router.put('/', validate(putAuthenticationSchema), AuthenticationsController.putAuthentication);
router.delete('/', validate(deleteAuthenticationSchema), AuthenticationsController.deleteAuthentication);

export default router;