import { Router } from 'express';
import {
  analyzeProfile,
  refreshProfile,
  listProfiles,
  getProfile,
} from '../controllers/profileController.js';
import { validate } from '../middleware/validate.js';
import {
  usernameParamValidation,
  listProfilesValidation,
} from '../validators/profileValidator.js';

const router = Router();

router.get('/', listProfilesValidation, validate, listProfiles);
router.post('/analyze/:username', usernameParamValidation, validate, analyzeProfile);
router.put('/:username/refresh', usernameParamValidation, validate, refreshProfile);
router.get('/:username', usernameParamValidation, validate, getProfile);

export default router;
