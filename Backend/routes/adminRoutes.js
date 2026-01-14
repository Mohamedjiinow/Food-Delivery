import express from 'express';
import { adminLogin, adminRegister } from '../controllers/admincontroller.js'; // Hubi magaca feylka inuu sax yahay

const router = express.Router();

router.post('/login', adminLogin);
router.post('/register', adminRegister);

export default router;