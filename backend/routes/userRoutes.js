const express = require("express")
const router = express.Router()

const {getusers,getUserById,updateUserDetails} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")




router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);


router.get("/getuserbyid",
    authmiddleware,
    authorizedrole("admin"),
    getUserById
);

router.patch("/updateUserDetails",
    authmiddleware,
    authorizedrole("admin"),
    updateUserDetails
);

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

module.exports = router;
