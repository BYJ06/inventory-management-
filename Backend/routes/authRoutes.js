const express = require("express");
const router = express.Router();
const {registerUser,loginUser,createUser} = require("../controllers/authController");
const { authenticateToken,authorizeRole } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/users", authenticateToken, authorizeRole("admin"), createUser);

module.exports = router;