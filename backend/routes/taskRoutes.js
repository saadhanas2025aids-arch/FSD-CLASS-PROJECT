
const express = require("express");
const router = express.Router();

const {createTask, getTasks} = require("../controller/taskController");
const authmiddleware = require("../middleware/authmiddleware");

router.post("/createtask",
    authmiddleware,
    createTask
);

router.get("/gettasks",
    authmiddleware,
    getTasks
);

module.exports = router;
