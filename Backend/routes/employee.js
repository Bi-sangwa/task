import { Router } from 'express';
const router = Router();
import Employee from '../models/Employee.js';

router.post('/', async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:EmpID', async (req, res) => {
  try {
    const employee = await Employee.findOne({ EmpID: req.params.EmpID });
    if (!employee) return res.status(404).json({ error: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:EmpID', async (req, res) => {
  try {
    const employee = await Employee.findOneAndUpdate(
      { EmpID: req.params.EmpID },
      req.body,
      { new: true, runValidators: true }
    );
    if (!employee) return res.status(404).json({ error: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:EmpID', async (req, res) => {
  try {
    const employee = await Employee.findOneAndDelete({ EmpID: req.params.EmpID });
    if (!employee) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
