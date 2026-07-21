const express = require("express");

const router = express.Router();

const educationController = require("../controllers/educationController");

const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorizeMiddleware");

const ROLES = require("../constants/roles");

router.get(
    "/",
    authenticate,
    authorize(ROLES.CANDIDATE),
    educationController.getAll
);

router.post(
    "/",
    authenticate,
    authorize(ROLES.CANDIDATE),
    educationController.create
);

router.put(
    "/:id",
    authenticate,
    authorize(ROLES.CANDIDATE),
    educationController.update
);

router.delete(
    "/:id",
    authenticate,
    authorize(ROLES.CANDIDATE),
    educationController.delete
);

module.exports = router;