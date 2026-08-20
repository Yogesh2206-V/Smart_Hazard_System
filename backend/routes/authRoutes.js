import {Router} from 'express';
import {deleteAccount,getAccount,listAccounts,login,register,updateAccount} from '../controllers/authController.js';
import {requireAdmin,requireAuth} from '../middleware/authMiddleware.js';

const router=Router();
router.post('/register',register);
router.post('/login',login);
router.get('/account',requireAuth,getAccount);
router.get('/accounts',requireAuth,requireAdmin,listAccounts);
router.delete('/accounts/:id',requireAuth,requireAdmin,deleteAccount);
router.put('/account',requireAuth,updateAccount);
export default router;
