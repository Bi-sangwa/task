import { Router } from 'express';
const router = Router();
import Position from '../models/Position.js';

router.post('/', async (req, res) => {
  try {
    const position = new Position(req.body);
    await position.save();
    res.status(201).json(position);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const positions = await Position.find();
    res.json(positions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:PosName', async (req, res) => {
  try {
    const position = await Position.findOne({ PosName: req.params.PosName });
    if (!position) return res.status(404).json({ error: 'Position not found' });
    res.json(position);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:PosName', async (req, res) => {
  try {
    const position = await Position.findOneAndUpdate(
      { PosName: req.params.PosName },
      req.body,
      { new: true, runValidators: true }
    );
    if (!position) return res.status(404).json({ error: 'Position not found' });
    res.json(position);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:PosName', async (req, res) => {
  try {
    const position = await Position.findOneAndDelete({ PosName: req.params.PosName });
    if (!position) return res.status(404).json({ error: 'Position not found' });
    res.json({ message: 'Position deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
