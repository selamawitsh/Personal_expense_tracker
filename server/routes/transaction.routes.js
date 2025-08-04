import express from 'express'
import { getTransactions, addTransaction, updateTransaction, deleteTransaction } from '../controllers/transaction.controller.js'
import authMiddleware from '../middleware/auth.middleware.js'

const router = express.Router();

router.use(authMiddleware);

router.get('/', getTransactions);
router.post('/add-transaction' , addTransaction);
router.put('/update-transaction/:id'  , updateTransaction);
router.delete('/delete-transaction/:id'  , deleteTransaction);


export default router