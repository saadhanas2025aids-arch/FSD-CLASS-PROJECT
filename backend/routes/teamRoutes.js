
const express = require("express");
const router = express.Router();

const {
    createTeam,
    getTeams,
    getTeamById,
    addMember,
    removeMember,
    updateTeam,
    deleteTeam
} = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/create", authmiddleware, createTeam);

router.get("/get", authmiddleware, getTeams);

router.get("/:id", authmiddleware, getTeamById);

router.post("/:id/addmember", authmiddleware, addMember);

router.delete("/:id/removemember", authmiddleware, removeMember);

router.put("/:id", authmiddleware, updateTeam);

router.delete("/:id", authmiddleware, deleteTeam);

module.exports = router;
