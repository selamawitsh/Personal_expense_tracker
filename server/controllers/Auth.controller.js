import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import UserModel from '../models/user.model.js';

// Generate JWT
const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register user
const registerUser = async (req, res) => {
  try {
    const { FullName, email, password } = req.body;

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({ message: "User already exists", success: false });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create and save the new user
    const newUser = new UserModel({
      FullName,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    // Generate token
    const token = generateToken(newUser._id);

    // Send response with token and user (excluding password)
    const { password: _, ...userWithoutPassword } = newUser.toObject(); // omit password
    res.send({
      message: 'User registered successfully',
      success: true,
      token,
      user: userWithoutPassword,
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({ message: 'Server error', success: false });
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(404).send({ message: 'User not found', success: false });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).send({ message: 'Invalid credentials', success: false });
    }

    const token = generateToken(user._id);

    // Exclude password from the user object before sending it
    const { password: _, ...userWithoutPassword } = user.toObject();

    res.send({
      message: 'Login successful',
      success: true,
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: 'Server error', success: false });
  }
};

const getAllUser = async (req, res) => {
    try {
        const users = await UserModel.find();
        res.send({ users, success: true });
    } catch (error) {
        console.log(error);
        res.status(500).send({ error: "Internal server error" });
    }
};

export { registerUser, loginUser, getAllUser };
