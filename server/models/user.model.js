import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    FullName:{type: String, required: true},
    email:{type: String, required: true, unique: true},
    password: { type: String, required: true },
    monthlyIncome: {type: Number}
})

export default mongoose.model('User', userSchema);