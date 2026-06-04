import { Router } from 'express';
const router = Router();
import jwt from 'jsonwebtoken';
import Users from '../models/Users.js';

const getJwtSecret = () => process.env.JWT_SECRET || 'your_jwt_secret_key';

router.post('/register', async (req, res) => {
  try {
    const { UserName, Password } = req.body;
    const user = new Users({ UserName, Password });
    await user.save();
    const token = jwt.sign({ UserName: user.UserName }, getJwtSecret(), { expiresIn: '24h' });
    res.status(201).json({ UserName: user.UserName, token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { UserName, Password } = req.body;
    const user = await Users.findOne({ UserName });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await user.comparePassword(Password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ UserName: user.UserName }, getJwtSecret(), { expiresIn: '24h' });
    res.json({ UserName: user.UserName, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
