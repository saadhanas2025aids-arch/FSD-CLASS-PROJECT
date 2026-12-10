
const Task = require("../models/tasks");

const createTask = async(req,res,next) => {
    try{
        const {title, description, dueDate, projectId} = req.body;

        const Project = require("../models/projects");

        const project = await Project.findOne({
            _id: projectId,
            userId: req.user.id
        });

        if(!project){
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate,
            userId: req.user.id,
            projectId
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
        const {projectId} = req.params;

        let tasks;

        if(projectId){
            const Project = require("../models/projects");

            const project = await Project.findOne({
                _id: projectId,
                userId: req.user.id
            });

            if(!project){
                return res.status(404).json({
                    success: false,
                    message: "Project not found"
                });
            }

            tasks = await Task.find({
                userId: req.user.id,
                projectId: projectId
            });
        }else{
            tasks = await Task.find({
                userId: req.user.id
            });
        }

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    }catch(error){
        next(error);
    }
};

const updateTask = async(req,res,next) => {
    try{
        const {title, description, dueDate, status} = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            {
                title,
                description,
                dueDate,
                ...(status ? {status} : {})
            },
            { new: true, runValidators: true }
        );

        if(!task){
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    }catch(error){
        next(error);
    }
};


const deleteTask = async(req,res,next) => {
    try{
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if(!task){
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    }catch(error){
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};