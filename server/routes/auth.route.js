import express from 'express'
import { registerUser, loginUser, getAllUser } from '../controllers/Auth.controller.js'
const router= express.Router();

router.post('/register',registerUser);
router.post('/login', loginUser);
router.get('/users', getAllUser);

export default router