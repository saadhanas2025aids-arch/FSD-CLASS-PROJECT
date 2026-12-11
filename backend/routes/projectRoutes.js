
const express = require("express");
const router = express.Router();

const {
    createProject,
    getProjects,
    updateProject,
    deleteProject,
    allocateTeam
} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/createproject", authmiddleware, createProject);

router.get("/getprojects", authmiddleware, getProjects);

router.put("/updateproject/:id", authmiddleware, updateProject);

router.delete("/deleteproject/:id", authmiddleware, deleteProject);

router.put("/allocateteam/:id", authmiddleware, allocateTeam);

module.exports = router;
