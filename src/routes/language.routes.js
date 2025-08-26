import { Router } from "express";
import { methods as languageRoutes } from "../controllers/language.controllers";
const router = Router();

router.get('/', languageRoutes.getLanguages)

router.post('/', languageRoutes.addLanguage);

export default router;
