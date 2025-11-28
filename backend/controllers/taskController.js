const Task = require('../models/task');
const { taskSchema } = require('../utils/validation');

// Create Task
exports.createTask = async (req, res, next) => {
    try {
        const { error } = taskSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }

        const taskData = { 
            ...req.body, 
            owner: req.user._id,
            completed: req.body.status === 'completed'
        };
        
        const task = new Task(taskData);
        await task.save();
        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
};

// Get All Tasks
exports.getTasks = async (req, res, next) => {
    try {
        if (req.user.role === 'admin') {
            const tasks = await Task.find().populate('owner', 'name email');
            return res.json(tasks);
        }

        const tasks = await Task.find({ owner: req.user._id });
        res.json(tasks);
    } catch (err) {
        next(err);
    }
};

// Get Single Task
exports.getTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) {
            return res.status(403).json({ message: 'Forbidden' });
        }

        res.json(task);
    } catch (err) {
        next(err);
    }
};

// Update Task
exports.updateTask = async (req, res, next) => {
    try {
        const { error } = taskSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }

        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) {
            return res.status(403).json({ message: 'Forbidden' });
        }

        task.title = req.body.title;
        task.description = req.body.description;
        task.status = req.body.status || 'pending';
        task.completed = req.body.status === 'completed';

        await task.save();
        res.json(task);
    } catch (err) {
        next(err);
    }
};

// Delete Task
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) {
            return res.status(403).json({ message: 'Forbidden' });
        }

        await task.deleteOne();
        res.json({ message: 'Task deleted' });
    } catch (err) {
        next(err);
    }
};