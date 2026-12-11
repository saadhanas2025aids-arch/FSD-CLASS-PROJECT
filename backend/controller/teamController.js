
const Team = require("../models/team");
const User = require("../models/user");

// Create Team
const createTeam = async (req, res) => {
    try {
        const { name, description } = req.body;

        const team = await Team.create({
            name,
            description,
            leader: req.user.id,
            members: [req.user.id]
        });

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Teams
const getTeams = async (req, res) => {
    try {
        const teams = await Team.find({
            members: req.user.id
        })
        .populate("leader", "name email")
        .populate("members", "name email");

        res.status(200).json({
            success: true,
            data: teams
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Single Team
const getTeamById = async (req, res) => {
    try {
        const team = await Team.findOne({
            _id: req.params.id,
            members: req.user.id
        })
        .populate("leader", "name email")
        .populate("members", "name email");

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Add Member Using Email

const addMember = async (req, res) => {
    try {
        const { email } = req.body;

        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        if (String(team.leader) !== String(req.user.id)) {
            return res.status(403).json({
                success: false,
                message: "Only team leader can add members"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (team.members.some(
            member => String(member) === String(user._id)
        )) {
            return res.status(400).json({
                success: false,
                message: "User is already a team member"
            });
        }

        team.members.push(user._id);
        await team.save();

        res.status(200).json({
            success: true,
            message: "Member added successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Remove Member
const removeMember = async (req, res) => {
    try {
        const { userId } = req.body;

        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        if (String(team.leader) !== String(req.user.id)) {
            return res.status(403).json({
                success: false,
                message: "Only team leader can remove members"
            });
        }

        if (team.leader.toString() === userId) {
            return res.status(400).json({
                success: false,
                message: "Team leader cannot be removed"
            });
        }

        team.members = team.members.filter(
            member => member.toString() !== userId
        );

        await team.save();

        res.status(200).json({
            success: true,
            message: "Member removed successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Team
const updateTeam = async (req, res) => {
    try {
        const { name, description } = req.body;

        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        if (String(team.leader) !== String(req.user.id)) {
            return res.status(403).json({
                success: false,
                message: "Only team leader can update team"
            });
        }

        team.name = name || team.name;
        team.description = description || team.description;

        await team.save();

        res.status(200).json({
            success: true,
            message: "Team updated successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Team
const deleteTeam = async (req, res) => {
    try {
        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        if (String(team.leader) !== String(req.user.id)) {
            return res.status(403).json({
                success: false,
                message: "Only team leader can delete team"
            });
        }

        await Team.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Team deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createTeam,
    getTeams,
    getTeamById,
    addMember,
    removeMember,
    updateTeam,
    deleteTeam
};
