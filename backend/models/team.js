
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    leader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }]
});

module.exports = mongoose.model("Team", teamSchema);
