



import { User } from '../models/index.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// const validateInputs = (name, email, password, address, res) => {
//   if (name && (name.length < 20 || name.length > 60)) {
//     return res.status(400).json({ message: 'Name must be between 20 and 60 characters.' });
//   }
//   if (address && address.length > 400) {
//     return res.status(400).json({ message: 'Address must not exceed 400 characters.' });
//   }
//   if (password) {
//     const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,16}$)/;
//     if (!passRegex.test(password)) {
//       return res.status(400).json({ message: 'Password must be 8-16 chars with 1 uppercase and 1 special symbol.' });
//     }
//   }
//   return true;
// };

const validateInputs = (name, email, password, address, res) => {
  if (name && (name.length < 20 || name.length > 60)) {
    return res.status(400).json({ message: 'Name must be between 20 and 60 characters.' });
  }
  if (address && address.length > 400) {
    return res.status(400).json({ message: 'Address must not exceed 400 characters.' });
  }
  if (password) {
    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,16}$/;
    if (!passRegex.test(password)) {
      return res.status(400).json({ message: 'Password must be 8-16 chars with 1 uppercase and 1 special symbol.' });
    }
  }
  return true;
};



export const register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;
    if (validateInputs(name, email, password, address, res) !== true) return;

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, address, role: 'User' });
    
    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updatePassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    if (validateInputs(null, null, newPassword, null, res) !== true) return;

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.update({ password: hashedPassword }, { where: { id: req.user.id } });
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};