import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import AuthRoute from './routes/auth.route.js';
import TransactionRoute from './routes/transaction.routes.js'


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

connectDB()

app.use('/api/auth', AuthRoute)
app.use('/api/transactions', TransactionRoute)


app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});