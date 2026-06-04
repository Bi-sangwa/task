import { Router } from 'express';
const router = Router();
import Department from '../models/Department.js';

router.post('/', async (req, res) => {
  try {
    const department = new Department(req.body);
    await department.save();
    res.status(201).json(department);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:DepartName', async (req, res) => {
  try {
    const department = await Department.findOne({ DepartName: req.params.DepartName });
    if (!department) return res.status(404).json({ error: 'Department not found' });
    res.json(department);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:DepartName', async (req, res) => {
  try {
    const department = await Department.findOneAndUpdate(
      { DepartName: req.params.DepartName },
      req.body,
      { new: true, runValidators: true }
    );
    if (!department) return res.status(404).json({ error: 'Department not found' });
    res.json(department);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:DepartName', async (req, res) => {
  try {
    const department = await Department.findOneAndDelete({ DepartName: req.params.DepartName });
    if (!department) return res.status(404).json({ error: 'Department not found' });
    res.json({ message: 'Department deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
