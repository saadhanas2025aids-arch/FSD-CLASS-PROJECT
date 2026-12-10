
const Project = require("../models/projects");

const createProject = async(req,res,next) => {
    try{
        const {title, description, dueDate} = req.body;

        const project = await Project.create({
            title,
            description,
            dueDate,
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    }catch(error){
        next(error);
    }
};

const getProjects = async(req,res,next) => {
    try{
        const projects = await Project.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });

    }catch(error){
        next(error);
    }
};

const updateProject = async(req,res,next) => {
    try{
        const {title, description, dueDate, status} = req.body;

        const project = await Project.findOneAndUpdate(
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
            {new: true, runValidators: true}
        );

        if(!project){
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    }catch(error){
        next(error);
    }
};

const deleteProject = async(req,res,next) => {
    try{
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if(!project){
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    }catch(error){
        next(error);
    }
};

module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};
