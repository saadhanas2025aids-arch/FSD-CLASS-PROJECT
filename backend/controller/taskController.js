
const Task = require("../models/tasks");
const createTask = async(req,res,next) => {
    try{
        const {title, description, dueDate} = req.body;

        const task = await Task.create({
            title,
            description,
            dueDate,
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    }catch(error){
        next(error);
    }
};


const getTasks = async(req,res,next) => {
    try{
        const tasks = await Task.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    }catch(error){
        next(error);
    }
};


module.exports = {createTask, getTasks};
